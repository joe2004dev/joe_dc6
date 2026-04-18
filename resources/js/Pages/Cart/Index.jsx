import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency } from '@/lib/format';
import { Head, Link, router } from '@inertiajs/react';

export default function CartIndex({ cart }) {
    const updateQuantity = (itemId, quantity) => {
        router.patch(route('cart.update', itemId), { quantity }, { preserveScroll: true });
    };

    const removeItem = (itemId) => {
        router.delete(route('cart.destroy', itemId), { preserveScroll: true });
    };

    return (
        <StoreLayout>
            <Head title="Cart" />

            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <section className="panel p-8">
                    <h1 className="font-['Sora'] text-3xl font-bold text-slate-900">
                        Your Cart
                    </h1>
                    <p className="mt-3 text-sm text-slate-500">
                        Review your selected MotoParts items before heading to checkout.
                    </p>

                    <div className="mt-8 space-y-5">
                        {cart.items.map((item) => (
                            <div
                                key={item.id}
                                className="grid gap-4 rounded-[1.75rem] border border-slate-200 p-4 md:grid-cols-[140px_1fr_auto]"
                            >
                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="h-32 w-full rounded-2xl object-cover"
                                />

                                <div>
                                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                                        {item.product.category}
                                    </p>
                                    <h2 className="mt-2 font-['Sora'] text-xl font-semibold text-slate-900">
                                        {item.product.name}
                                    </h2>
                                    <p className="mt-2 text-sm text-slate-500">
                                        SKU: {item.product.sku}
                                    </p>
                                    <div className="mt-4 flex max-w-[140px] items-center gap-2">
                                        <input
                                            type="number"
                                            min="1"
                                            max={item.product.stock_quantity}
                                            defaultValue={item.quantity}
                                            onBlur={(event) =>
                                                updateQuantity(item.id, Number(event.target.value))
                                            }
                                            className="w-full rounded-2xl border border-slate-200 px-3 py-2 text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="flex flex-col items-end justify-between gap-4">
                                    <p className="font-['Sora'] text-xl font-bold text-blue-700">
                                        {formatCurrency(item.line_total)}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => removeItem(item.id)}
                                        className="text-sm font-medium text-red-500"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}

                        {cart.items.length === 0 && (
                            <div className="rounded-[1.75rem] border border-dashed border-slate-200 p-10 text-center text-slate-500">
                                Your cart is empty.
                            </div>
                        )}
                    </div>
                </section>

                <aside className="panel h-fit p-8">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Order Summary
                    </h2>
                    <div className="mt-8 space-y-4 text-sm">
                        <div className="flex items-center justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span>{formatCurrency(cart.subtotal)}</span>
                        </div>
                        <div className="flex items-center justify-between font-semibold text-slate-900">
                            <span>Total</span>
                            <span>{formatCurrency(cart.total)}</span>
                        </div>
                    </div>

                    <Link
                        href={route('checkout.create')}
                        className="mt-8 block rounded-2xl bg-blue-700 px-5 py-4 text-center text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Proceed to Checkout
                    </Link>
                </aside>
            </div>
        </StoreLayout>
    );
}
