<?php

namespace App\Http\Controllers;

use App\Models\Address;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Order;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function create(Request $request): Response|RedirectResponse
    {
        $cart = $this->activeCart($request);
        $cart->load('items.product');

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.show')->with('error', 'Your cart is empty.');
        }

        $subtotal = $cart->items->sum(fn (CartItem $item) => $item->quantity * $item->unit_price);
        $shippingFee = $subtotal >= 300 ? 0 : 25;
        $defaultAddress = $request->user()->addresses()->latest()->first();

        return Inertia::render('Checkout/Create', [
            'cart' => [
                'items' => $cart->items->map(fn (CartItem $item) => [
                    'id' => $item->id,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'line_total' => number_format($item->quantity * $item->unit_price, 2, '.', ''),
                    'product' => [
                        'name' => $item->product->name,
                        'sku' => $item->product->sku,
                        'image' => $item->product->image_src,
                    ],
                ]),
                'subtotal' => number_format($subtotal, 2, '.', ''),
                'shipping_fee' => number_format($shippingFee, 2, '.', ''),
                'total' => number_format($subtotal + $shippingFee, 2, '.', ''),
            ],
            'address' => $defaultAddress,
            'paymentMethods' => [
                ['value' => 'cash_on_delivery', 'label' => 'Cash on Delivery'],
                ['value' => 'bank_transfer', 'label' => 'Bank Transfer'],
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'recipient_name' => ['required', 'string', 'max:255'],
            'phone' => ['required', 'string', 'max:50'],
            'address_line_1' => ['required', 'string', 'max:255'],
            'address_line_2' => ['nullable', 'string', 'max:255'],
            'city' => ['required', 'string', 'max:120'],
            'province' => ['required', 'string', 'max:120'],
            'postal_code' => ['required', 'string', 'max:20'],
            'payment_method' => ['required', 'in:cash_on_delivery,bank_transfer'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ]);

        $cart = $this->activeCart($request);
        $cart->load('items.product');

        if ($cart->items->isEmpty()) {
            return redirect()->route('cart.show')->with('error', 'Your cart is empty.');
        }

        foreach ($cart->items as $item) {
            if ($item->quantity > $item->product->stock_quantity) {
                return redirect()->route('cart.show')->with('error', "Insufficient stock for {$item->product->name}.");
            }
        }

        $subtotal = $cart->items->sum(fn (CartItem $item) => $item->quantity * $item->unit_price);
        $shippingFee = $subtotal >= 300 ? 0 : 25;

        $order = DB::transaction(function () use ($request, $validated, $cart, $subtotal, $shippingFee) {
            $address = Address::query()->create([
                'user_id' => $request->user()->id,
                'label' => 'Latest checkout',
                'recipient_name' => $validated['recipient_name'],
                'phone' => $validated['phone'],
                'address_line_1' => $validated['address_line_1'],
                'address_line_2' => $validated['address_line_2'] ?? null,
                'city' => $validated['city'],
                'province' => $validated['province'],
                'postal_code' => $validated['postal_code'],
                'is_default' => ! $request->user()->addresses()->exists(),
            ]);

            $order = Order::query()->create([
                'user_id' => $request->user()->id,
                'address_id' => $address->id,
                'order_number' => 'MP-' . now()->format('Ymd') . '-' . str_pad((string) random_int(1, 99999), 5, '0', STR_PAD_LEFT),
                'status' => 'pending',
                'payment_method' => $validated['payment_method'],
                'subtotal' => $subtotal,
                'shipping_fee' => $shippingFee,
                'total_amount' => $subtotal + $shippingFee,
                'recipient_name' => $validated['recipient_name'],
                'phone' => $validated['phone'],
                'address_line_1' => $validated['address_line_1'],
                'address_line_2' => $validated['address_line_2'] ?? null,
                'city' => $validated['city'],
                'province' => $validated['province'],
                'postal_code' => $validated['postal_code'],
                'notes' => $validated['notes'] ?? null,
                'placed_at' => now(),
            ]);

            foreach ($cart->items as $item) {
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'product_name' => $item->product->name,
                    'product_sku' => $item->product->sku,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->unit_price,
                    'line_total' => $item->quantity * $item->unit_price,
                ]);

                $item->product->decrement('stock_quantity', $item->quantity);
            }

            $cart->items()->delete();
            $cart->update(['checked_out_at' => now()]);

            return $order;
        });

        return redirect()->route('orders.show', $order)->with('success', 'Order placed successfully.');
    }

    private function activeCart(Request $request): Cart
    {
        return Cart::query()->firstOrCreate([
            'user_id' => $request->user()->id,
            'checked_out_at' => null,
        ]);
    }
}
