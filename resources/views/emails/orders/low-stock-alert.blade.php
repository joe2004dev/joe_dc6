<h1>Low Stock Alert</h1>
<p>Order <strong>{{ $order->order_number }}</strong> pushed the following products to their low stock threshold.</p>
<ul>
    @foreach ($lowStockItems as $item)
        <li>{{ $item['name'] }} ({{ $item['sku'] }}) - {{ $item['stock_quantity'] }} left, threshold {{ $item['low_stock_threshold'] }}</li>
    @endforeach
</ul>
