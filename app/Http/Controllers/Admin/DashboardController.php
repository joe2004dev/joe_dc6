<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $salesTotal = Order::query()->sum('total_amount') ?? 0;
        $orderTotal = Order::query()->count();
        $customerTotal = User::query()->where('role', 'customer')->count();
        
        $lowStockProducts = Product::query()
            ->whereColumn('stock_quantity', '<=', 'low_stock_threshold')
            ->count();

        // Fixed MySQL/MariaDB compatible query
        $salesByMonth = Order::query()
            ->selectRaw("MONTH(created_at) as month, SUM(total_amount) as total")
            ->whereYear('created_at', date('Y')) // Only current year
            ->groupBy('month')
            ->orderBy('month')
            ->get()
            ->map(fn ($row) => [
                'label' => now()->month((int) $row->month)->format('M'),
                'total' => (float) $row->total,
            ]);

        $topCategories = Category::query()
            ->leftJoin('products', 'products.category_id', '=', 'categories.id')
            ->leftJoin('order_items', 'order_items.product_id', '=', 'products.id')
            ->select('categories.name', DB::raw('COALESCE(SUM(order_items.line_total), 0) as revenue'))
            ->groupBy('categories.id', 'categories.name')
            ->orderByDesc('revenue')
            ->take(5)
            ->get();

        $recentOrders = Order::query()
            ->latest()
            ->take(5)
            ->get()
            ->map(fn (Order $order) => [
                'id' => $order->id,
                'order_number' => $order->order_number,
                'customer' => $order->recipient_name,
                'status' => $order->status,
                'amount' => (float) $order->total_amount,
                'date' => $order->created_at->format('Y-m-d'),
            ]);

        return Inertia::render('Admin/Dashboard', [
            'metrics' => [
                'sales' => (float) $salesTotal,
                'orders' => $orderTotal,
                'customers' => $customerTotal,
                'lowStock' => $lowStockProducts,
            ],
            'salesByMonth' => $salesByMonth,
            'topCategories' => $topCategories,
            'recentOrders' => $recentOrders,
        ]);
    }
}