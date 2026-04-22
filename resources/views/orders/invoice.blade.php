<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Invoice {{ $order->order_number }}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 32px; background: #f8fafc; color: #0f172a; }
        .sheet { max-width: 980px; margin: 0 auto; background: #fff; border-radius: 24px; padding: 32px; box-shadow: 0 18px 40px rgba(15, 23, 42, 0.08); }
        .row { display: flex; gap: 24px; flex-wrap: wrap; justify-content: space-between; }
        .card { border: 1px solid #e2e8f0; border-radius: 20px; padding: 20px; flex: 1 1 280px; }
        .muted { color: #64748b; font-size: 14px; }
        .badge { display: inline-block; padding: 8px 14px; border-radius: 999px; background: #dbeafe; color: #1d4ed8; font-weight: 700; text-transform: uppercase; font-size: 12px; }
        table { width: 100%; border-collapse: collapse; margin-top: 16px; }
        th, td { text-align: left; padding: 12px 0; border-bottom: 1px solid #e2e8f0; font-size: 14px; }
        .right { text-align: right; }
        .timeline-item { padding: 12px 0; border-bottom: 1px solid #e2e8f0; }
        .actions { margin-top: 24px; display: flex; gap: 12px; flex-wrap: wrap; }
        .button { display: inline-block; padding: 12px 18px; border-radius: 14px; background: #0f172a; color: #fff; text-decoration: none; }
        .button.alt { background: #1d4ed8; }
        img.qr { width: 180px; height: 180px; border: 1px solid #e2e8f0; border-radius: 18px; padding: 12px; background: white; }
    </style>
</head>
<body>
    <div class="sheet">
        <div class="row">
            <div>
                <p class="muted">MotoParts Invoice</p>
                <h1 style="margin: 8px 0 0;">{{ $order->order_number }}</h1>
                <p class="muted">Placed {{ optional($order->placed_at)->format('M d, Y h:i A') }}</p>
            </div>
            <div style="text-align: right;">
                <span class="badge">{{ $order->status }}</span>
                <p class="muted" style="margin-top: 12px;">Payment: {{ str_replace('_', ' ', $order->payment_method) }}</p>
                <p class="muted">Tracking URL: {{ $trackingUrl }}</p>
            </div>
        </div>

        <div class="row" style="margin-top: 28px;">
            <div class="card">
                <p class="muted">Customer</p>
                <h3 style="margin-bottom: 8px;">{{ $order->recipient_name }}</h3>
                <p class="muted">{{ $order->user?->email }}</p>
                <p class="muted">{{ $order->phone }}</p>
            </div>
            <div class="card">
                <p class="muted">Delivery Address</p>
                <p style="margin: 10px 0 0; line-height: 1.7;">
                    {{ $order->address_line_1 }}<br>
                    @if ($order->address_line_2)
                        {{ $order->address_line_2 }}<br>
                    @endif
                    {{ $order->city }}, {{ $order->province }} {{ $order->postal_code }}
                </p>
            </div>
            <div class="card" style="max-width: 220px;">
                <p class="muted">Bonus QR Code</p>
                <img class="qr" src="{{ $qrCodeUrl }}" alt="Order QR Code">
            </div>
        </div>

        <div class="card" style="margin-top: 28px;">
            <h3 style="margin-top: 0;">Order Items</h3>
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>SKU</th>
                        <th class="right">Qty</th>
                        <th class="right">Unit Price</th>
                        <th class="right">Line Total</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($order->items as $item)
                        <tr>
                            <td>{{ $item->product_name }}</td>
                            <td>{{ $item->product_sku }}</td>
                            <td class="right">{{ $item->quantity }}</td>
                            <td class="right">PHP {{ number_format((float) $item->unit_price, 2) }}</td>
                            <td class="right">PHP {{ number_format((float) $item->line_total, 2) }}</td>
                        </tr>
                    @endforeach
                </tbody>
            </table>
        </div>

        <div class="row" style="margin-top: 28px;">
            <div class="card">
                <h3 style="margin-top: 0;">Status Timeline</h3>
                @foreach ($order->statusHistories as $history)
                    <div class="timeline-item">
                        <strong>{{ strtoupper($history->to_status) }}</strong>
                        <div class="muted">
                            {{ strtoupper($history->from_status ?? 'created') }} to {{ strtoupper($history->to_status) }}
                            by {{ $history->actor?->name ?? 'System' }}
                            on {{ $history->created_at->format('M d, Y h:i A') }}
                        </div>
                        @if ($history->notes)
                            <div class="muted">{{ $history->notes }}</div>
                        @endif
                    </div>
                @endforeach
            </div>
            <div class="card" style="max-width: 280px;">
                <h3 style="margin-top: 0;">Totals</h3>
                <p class="muted">Subtotal: PHP {{ number_format((float) $order->subtotal, 2) }}</p>
                <p class="muted">Shipping: PHP {{ number_format((float) $order->shipping_fee, 2) }}</p>
                <p style="font-size: 24px; font-weight: 700;">PHP {{ number_format((float) $order->total_amount, 2) }}</p>
                <div class="actions">
                    <a href="{{ route('orders.invoice.download', $order) }}" class="button alt">Download PDF</a>
                    <a href="{{ $trackingUrl }}" class="button">Open Order</a>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
