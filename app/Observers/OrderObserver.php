<?php

namespace App\Observers;

use App\Mail\LowStockAlertMail;
use App\Mail\OrderPlacedMail;
use App\Mail\OrderStatusUpdatedMail;
use App\Models\Order;
use App\Models\OrderStatusHistory;
use App\Models\User;
use Illuminate\Contracts\Events\ShouldHandleEventsAfterCommit;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;

class OrderObserver implements ShouldHandleEventsAfterCommit
{
    public function created(Order $order): void
    {
        $order->loadMissing('items.product', 'user');

        OrderStatusHistory::query()->create([
            'order_id' => $order->id,
            'changed_by' => $order->user_id,
            'from_status' => null,
            'to_status' => $order->status,
            'notes' => 'Order created and queued for fulfillment.',
        ]);

        if ($order->user?->email) {
            Mail::to($order->user->email)->send(new OrderPlacedMail($order));
        }

        $lowStockItems = $order->items
            ->filter(fn ($item) => $item->product && $item->product->stock_quantity <= $item->product->low_stock_threshold)
            ->map(fn ($item) => [
                'name' => $item->product->name,
                'sku' => $item->product->sku,
                'stock_quantity' => $item->product->stock_quantity,
                'low_stock_threshold' => $item->product->low_stock_threshold,
            ])
            ->values();

        if ($lowStockItems->isEmpty()) {
            return;
        }

        User::query()
            ->where('role', User::ROLE_ADMIN)
            ->whereNotNull('email')
            ->pluck('email')
            ->each(fn (string $email) => Mail::to($email)->send(new LowStockAlertMail($order, $lowStockItems->all())));
    }

    public function updated(Order $order): void
    {
        if (! $order->wasChanged('status')) {
            return;
        }

        $order->loadMissing('user');

        OrderStatusHistory::query()->create([
            'order_id' => $order->id,
            'changed_by' => Auth::id() ?? $order->user_id,
            'from_status' => $order->getOriginal('status'),
            'to_status' => $order->status,
            'notes' => 'Order status updated by an authorized user.',
        ]);

        if ($order->user?->email) {
            Mail::to($order->user->email)->send(
                new OrderStatusUpdatedMail($order, (string) $order->getOriginal('status'))
            );
        }
    }
}
