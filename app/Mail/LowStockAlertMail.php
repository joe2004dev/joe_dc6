<?php

namespace App\Mail;

use App\Models\Order;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class LowStockAlertMail extends Mailable
{
    use Queueable, SerializesModels;

    /**
     * @param  array<int, array{name: string, sku: string, stock_quantity: int, low_stock_threshold: int}>  $lowStockItems
     */
    public function __construct(public Order $order, public array $lowStockItems)
    {
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: "Low Stock Alert After Order {$this->order->order_number}",
        );
    }

    public function content(): Content
    {
        return new Content(
            view: 'emails.orders.low-stock-alert',
        );
    }
}
