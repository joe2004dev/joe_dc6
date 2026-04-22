<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Support\SimplePdfDocument;
use Illuminate\Http\Request;
use Illuminate\View\View;
use Symfony\Component\HttpFoundation\Response;

class OrderDocumentController extends Controller
{
    public function show(Request $request, Order $order): View
    {
        $this->authorizeAccess($request, $order);
        $order->load('items.product', 'user', 'statusHistories.actor');

        return view('orders.invoice', [
            'order' => $order,
            'trackingUrl' => route('orders.show', $order),
            'qrCodeUrl' => 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' . urlencode(route('orders.show', $order)),
        ]);
    }

    public function download(Request $request, Order $order): Response
    {
        $this->authorizeAccess($request, $order);
        $order->load('items.product', 'user', 'statusHistories.actor');

        $pdf = new SimplePdfDocument();
        $pdf->heading('MotoParts Invoice');
        $pdf->body("Order Number: {$order->order_number}");
        $pdf->body('Customer: ' . ($order->user?->name ?? $order->recipient_name));
        $pdf->body('Placed At: ' . optional($order->placed_at)->format('M d, Y h:i A'));
        $pdf->body('Status: ' . strtoupper($order->status));
        $pdf->body('Payment Method: ' . str_replace('_', ' ', $order->payment_method));
        $pdf->divider();
        $pdf->subheading('Delivery');
        $pdf->body($order->recipient_name);
        $pdf->body($order->phone);
        $pdf->body(collect([
            $order->address_line_1,
            $order->address_line_2,
            $order->city,
            $order->province,
            $order->postal_code,
        ])->filter()->implode(', '));
        $pdf->spacer();
        $pdf->subheading('Items');

        foreach ($order->items as $item) {
            $pdf->body(sprintf(
                '%-30s %3s x PHP %8s = PHP %9s',
                $item->product_name,
                $item->quantity,
                number_format((float) $item->unit_price, 2),
                number_format((float) $item->line_total, 2)
            ));
        }

        $pdf->spacer();
        $pdf->subheading('Totals');
        $pdf->body('Subtotal: PHP ' . number_format((float) $order->subtotal, 2));
        $pdf->body('Shipping: PHP ' . number_format((float) $order->shipping_fee, 2));
        $pdf->body('Grand Total: PHP ' . number_format((float) $order->total_amount, 2));
        $pdf->spacer();
        $pdf->subheading('Status Timeline');

        foreach ($order->statusHistories as $history) {
            $pdf->body(sprintf(
                '%s -> %s by %s on %s',
                strtoupper($history->from_status ?? 'created'),
                strtoupper($history->to_status),
                $history->actor?->name ?? 'System',
                $history->created_at->format('M d, Y h:i A')
            ));
        }

        $pdf->spacer();
        $pdf->body('Tracking URL: ' . route('orders.show', $order));
        $pdf->body('QR code is available in the invoice web view for this order.');

        return response($pdf->output("Invoice {$order->order_number}"), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="invoice-' . $order->order_number . '.pdf"',
        ]);
    }

    private function authorizeAccess(Request $request, Order $order): void
    {
        abort_unless(
            $order->user_id === $request->user()?->id || $request->user()?->canAccessAdminPanel(),
            403
        );
    }
}
