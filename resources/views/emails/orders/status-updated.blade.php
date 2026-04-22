<h1>Order Status Updated</h1>
<p>Your order <strong>{{ $order->order_number }}</strong> moved from <strong>{{ $previousStatus }}</strong> to <strong>{{ $order->status }}</strong>.</p>
<p>Total amount: PHP {{ number_format((float) $order->total_amount, 2) }}</p>
<p>Open your order page to view the updated timeline and invoice.</p>
