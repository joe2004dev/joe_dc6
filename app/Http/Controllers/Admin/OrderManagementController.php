<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderManagementController extends Controller
{
    public function index(Request $request): Response
    {
        $status = (string) $request->string('status');

        $orders = Order::query()
            ->when($status !== '', fn ($query) => $query->where('status', $status))
            ->latest()
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Order $order) => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer' => $order->recipient_name,
                'status' => $order->status,
                'payment_method' => $order->payment_method,
                'total_amount' => $order->total_amount,
                'created_at' => $order->created_at->format('Y-m-d'),
            ]);

        return Inertia::render('Admin/Orders/Index', [
            'orders' => $orders,
            'filters' => ['status' => $status],
            'statuses' => ['pending', 'paid', 'shipped', 'completed'],
        ]);
    }

    public function show(Order $order): Response
    {
        $order->load('items.product', 'user', 'statusHistories.actor');

        return Inertia::render('Admin/Orders/Show', [
            'order' => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'status' => $order->status,
                'payment_method' => $order->payment_method,
                'customer' => $order->user?->name,
                'email' => $order->user?->email,
                'recipient_name' => $order->recipient_name,
                'phone' => $order->phone,
                'address' => collect([
                    $order->address_line_1,
                    $order->address_line_2,
                    $order->city,
                    $order->province,
                    $order->postal_code,
                ])->filter()->implode(', '),
                'subtotal' => $order->subtotal,
                'shipping_fee' => $order->shipping_fee,
                'total_amount' => $order->total_amount,
                'created_at' => $order->created_at->format('M d, Y h:i A'),
                'invoice_url' => route('orders.invoice.show', $order),
                'invoice_pdf_url' => route('orders.invoice.download', $order),
                'qr_code_url' => 'https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=' . urlencode(route('orders.show', $order)),
                'items' => $order->items->map(fn ($item) => [
                    'id' => $item->id,
                    'product_name' => $item->product_name,
                    'product_sku' => $item->product_sku,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'line_total' => $item->line_total,
                    'image' => $item->product?->image_src,
                ]),
                'status_history' => $order->statusHistories->map(fn ($history) => [
                    'id' => $history->id,
                    'from_status' => $history->from_status,
                    'to_status' => $history->to_status,
                    'changed_by' => $history->actor?->name ?? 'System',
                    'notes' => $history->notes,
                    'changed_at' => $history->created_at->format('M d, Y h:i A'),
                ]),
            ],
            'statuses' => ['pending', 'paid', 'shipped', 'completed'],
        ]);
    }

    public function update(Request $request, Order $order): RedirectResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'in:pending,paid,shipped,completed'],
        ]);

        $order->update(['status' => $validated['status']]);

        return back()->with('success', 'Order status updated.');
    }
}
