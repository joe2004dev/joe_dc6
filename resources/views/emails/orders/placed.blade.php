<h1>Order Confirmed</h1>
<p>Hi {{ $order->recipient_name }}, your order <strong>{{ $order->order_number }}</strong> has been placed successfully.</p>
<p>Total amount: PHP {{ number_format((float) $order->total_amount, 2) }}</p>
<p>You can review your order anytime from your dashboard.</p>
