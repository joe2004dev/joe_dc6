<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Support\SimplePdfDocument;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\Response as HttpResponse;

class ReportController extends Controller
{
    public function index(Request $request): Response
    {
        [$from, $to] = $this->resolveRange($request);
        $report = $this->buildReport($from, $to);

        return Inertia::render('Admin/Reports/Index', [
            ...$report,
            'filters' => [
                'from' => $from->toDateString(),
                'to' => $to->toDateString(),
            ],
            'pdf_url' => route('admin.reports.download', [
                'from' => $from->toDateString(),
                'to' => $to->toDateString(),
            ]),
        ]);
    }

    public function download(Request $request): HttpResponse
    {
        [$from, $to] = $this->resolveRange($request);
        $report = $this->buildReport($from, $to);

        $pdf = new SimplePdfDocument();
        $pdf->heading('MotoParts Sales and Operations Report');
        $pdf->body('Coverage: ' . $from->format('M d, Y') . ' to ' . $to->format('M d, Y'));
        $pdf->divider();
        $pdf->subheading('Summary');
        $pdf->body('Revenue: PHP ' . number_format($report['summary']['revenue'], 2));
        $pdf->body('Orders: ' . number_format($report['summary']['orders_count']));
        $pdf->body('Customers: ' . number_format($report['summary']['customers_count']));
        $pdf->body('Average Order Value: PHP ' . number_format($report['summary']['average_order_value'], 2));
        $pdf->spacer();
        $pdf->subheading('Status Breakdown');

        foreach ($report['status_breakdown'] as $row) {
            $pdf->body(sprintf(
                '%-14s %5s orders  PHP %10s',
                strtoupper($row['status']),
                $row['orders_count'],
                number_format($row['revenue'], 2)
            ));
        }

        $pdf->spacer();
        $pdf->subheading('Top Products');

        foreach ($report['top_products'] as $row) {
            $pdf->body(sprintf(
                '%-28s %5s units  PHP %10s',
                $row['product_name'],
                $row['units_sold'],
                number_format($row['revenue'], 2)
            ));
        }

        $pdf->spacer();
        $pdf->subheading('Top Customers');

        foreach ($report['top_customers'] as $row) {
            $pdf->body(sprintf(
                '%-26s %4s orders  PHP %10s',
                $row['name'],
                $row['orders_count'],
                number_format($row['revenue'], 2)
            ));
        }

        $pdf->spacer();
        $pdf->subheading('Low Stock Products');

        foreach ($report['low_stock_products'] as $row) {
            $pdf->body(sprintf(
                '%-28s %4s left  threshold %4s',
                $row['name'],
                $row['stock_quantity'],
                $row['low_stock_threshold']
            ));
        }

        return response($pdf->output('Sales Report'), 200, [
            'Content-Type' => 'application/pdf',
            'Content-Disposition' => 'attachment; filename="sales-report-' . $from->toDateString() . '-to-' . $to->toDateString() . '.pdf"',
        ]);
    }

    /**
     * @return array{0: Carbon, 1: Carbon}
     */
    private function resolveRange(Request $request): array
    {
        $validated = $request->validate([
            'from' => ['nullable', 'date'],
            'to' => ['nullable', 'date', 'after_or_equal:from'],
        ]);

        $from = isset($validated['from'])
            ? Carbon::parse($validated['from'])->startOfDay()
            : now()->subDays(29)->startOfDay();

        $to = isset($validated['to'])
            ? Carbon::parse($validated['to'])->endOfDay()
            : now()->endOfDay();

        return [$from, $to];
    }

    /**
     * @return array<string, mixed>
     */
    private function buildReport(Carbon $from, Carbon $to): array
    {
        $summary = Order::query()
            ->whereBetween('placed_at', [$from, $to])
            ->selectRaw('COUNT(*) as orders_count')
            ->selectRaw('COUNT(DISTINCT user_id) as customers_count')
            ->selectRaw('COALESCE(SUM(total_amount), 0) as revenue')
            ->selectRaw('COALESCE(AVG(total_amount), 0) as average_order_value')
            ->first();

        $dailySales = Order::query()
            ->whereBetween('placed_at', [$from, $to])
            ->selectRaw('DATE(placed_at) as report_day')
            ->selectRaw('COUNT(*) as orders_count')
            ->selectRaw('COALESCE(SUM(total_amount), 0) as revenue')
            ->groupBy(DB::raw('DATE(placed_at)'))
            ->orderBy(DB::raw('DATE(placed_at)'))
            ->get()
            ->map(fn ($row) => [
                'day' => Carbon::parse($row->report_day)->format('M d'),
                'orders_count' => (int) $row->orders_count,
                'revenue' => (float) $row->revenue,
            ]);

        $statusBreakdown = Order::query()
            ->whereBetween('placed_at', [$from, $to])
            ->select('status')
            ->selectRaw('COUNT(*) as orders_count')
            ->selectRaw('COALESCE(SUM(total_amount), 0) as revenue')
            ->groupBy('status')
            ->orderByDesc('orders_count')
            ->get()
            ->map(fn ($row) => [
                'status' => $row->status,
                'orders_count' => (int) $row->orders_count,
                'revenue' => (float) $row->revenue,
            ]);

        $topProducts = DB::table('order_items')
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->leftJoin('products', 'products.id', '=', 'order_items.product_id')
            ->leftJoin('categories', 'categories.id', '=', 'products.category_id')
            ->whereBetween('orders.placed_at', [$from, $to])
            ->selectRaw('COALESCE(order_items.product_name, products.name) as product_name')
            ->selectRaw('order_items.product_sku as sku')
            ->selectRaw("COALESCE(categories.name, 'Uncategorized') as category_name")
            ->selectRaw('SUM(order_items.quantity) as units_sold')
            ->selectRaw('COALESCE(SUM(order_items.line_total), 0) as revenue')
            ->groupBy('order_items.product_name', 'order_items.product_sku', 'categories.name')
            ->orderByDesc('revenue')
            ->limit(5)
            ->get()
            ->map(fn ($row) => [
                'product_name' => $row->product_name,
                'sku' => $row->sku,
                'category_name' => $row->category_name,
                'units_sold' => (int) $row->units_sold,
                'revenue' => (float) $row->revenue,
            ]);

        $topCustomers = Order::query()
            ->join('users', 'users.id', '=', 'orders.user_id')
            ->whereBetween('orders.placed_at', [$from, $to])
            ->select('users.id', 'users.name', 'users.email')
            ->selectRaw('COUNT(orders.id) as orders_count')
            ->selectRaw('COALESCE(SUM(orders.total_amount), 0) as revenue')
            ->groupBy('users.id', 'users.name', 'users.email')
            ->orderByDesc('revenue')
            ->limit(5)
            ->get()
            ->map(fn ($row) => [
                'id' => $row->id,
                'name' => $row->name,
                'email' => $row->email,
                'orders_count' => (int) $row->orders_count,
                'revenue' => (float) $row->revenue,
            ]);

        $lowStockProducts = Product::query()
            ->with('category')
            ->whereColumn('stock_quantity', '<=', 'low_stock_threshold')
            ->orderBy('stock_quantity')
            ->limit(6)
            ->get()
            ->map(fn (Product $product) => [
                'id' => $product->id,
                'name' => $product->name,
                'category' => $product->category?->name,
                'stock_quantity' => (int) $product->stock_quantity,
                'low_stock_threshold' => (int) $product->low_stock_threshold,
            ]);

        return [
            'summary' => [
                'revenue' => (float) ($summary?->revenue ?? 0),
                'orders_count' => (int) ($summary?->orders_count ?? 0),
                'customers_count' => (int) ($summary?->customers_count ?? 0),
                'average_order_value' => (float) ($summary?->average_order_value ?? 0),
            ],
            'daily_sales' => $dailySales,
            'status_breakdown' => $statusBreakdown,
            'top_products' => $topProducts,
            'top_customers' => $topCustomers,
            'low_stock_products' => $lowStockProducts,
        ];
    }
}
