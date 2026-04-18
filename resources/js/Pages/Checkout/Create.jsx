import InputError from '@/Components/InputError';
import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency } from '@/lib/format';
import { Head, useForm } from '@inertiajs/react';

export default function CheckoutCreate({ cart, address, paymentMethods }) {
    const { data, setData, post, processing, errors } = useForm({
        recipient_name: address?.recipient_name ?? '',
        phone: address?.phone ?? '',
        address_line_1: address?.address_line_1 ?? '',
        address_line_2: address?.address_line_2 ?? '',
        city: address?.city ?? '',
        province: address?.province ?? '',
        postal_code: address?.postal_code ?? '',
        payment_method: paymentMethods[0]?.value ?? 'cash_on_delivery',
        notes: '',
    });

    const submit = (event) => {
        event.preventDefault();
        post(route('checkout.store'));
    };

    return (
        <StoreLayout>
            <Head title="Checkout" />

            <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                <section className="panel p-8">
                    <h1 className="font-['Sora'] text-3xl font-bold text-slate-900">
                        Checkout
                    </h1>
                    <p className="mt-3 text-sm text-slate-500">
                        Complete your shipping details and choose a simulated payment method.
                    </p>

                    <div className="mt-8 grid gap-5 md:grid-cols-2">
                        {[
                            ['recipient_name', 'Full Name'],
                            ['phone', 'Phone'],
                            ['address_line_1', 'Address Line 1'],
                            ['address_line_2', 'Address Line 2'],
                            ['city', 'City'],
                            ['province', 'Province'],
                            ['postal_code', 'Postal Code'],
                        ].map(([field, label]) => (
                            <div key={field} className={field === 'address_line_1' ? 'md:col-span-2' : ''}>
                                <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                                    {label}
                                </label>
                                <input
                                    value={data[field]}
                                    onChange={(event) => setData(field, event.target.value)}
                                    className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                                />
                                <InputError message={errors[field]} className="mt-2" />
                            </div>
                        ))}
                    </div>

                    <div className="mt-8">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Payment Method
                        </p>
                        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                            {paymentMethods.map((method) => (
                                <label
                                    key={method.value}
                                    className={`rounded-[1.5rem] border p-4 ${
                                        data.payment_method === method.value
                                            ? 'border-blue-500 bg-blue-50'
                                            : 'border-slate-200 bg-white'
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="payment_method"
                                        value={method.value}
                                        checked={data.payment_method === method.value}
                                        onChange={(event) => setData('payment_method', event.target.value)}
                                        className="hidden"
                                    />
                                    <p className="font-semibold text-slate-900">{method.label}</p>
                                </label>
                            ))}
                        </div>
                        <InputError message={errors.payment_method} className="mt-2" />
                    </div>

                    <div className="mt-8">
                        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Notes
                        </label>
                        <textarea
                            value={data.notes}
                            onChange={(event) => setData('notes', event.target.value)}
                            rows="4"
                            className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        />
                        <InputError message={errors.notes} className="mt-2" />
                    </div>
                </section>

                <aside className="panel h-fit p-8">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Order Summary
                    </h2>

                    <div className="mt-6 space-y-4">
                        {cart.items.map((item) => (
                            <div key={item.id} className="flex gap-4 rounded-2xl bg-slate-50 p-3">
                                <img
                                    src={item.product.image}
                                    alt={item.product.name}
                                    className="h-16 w-16 rounded-2xl object-cover"
                                />
                                <div className="flex-1">
                                    <p className="font-medium text-slate-900">{item.product.name}</p>
                                    <p className="mt-1 text-xs uppercase tracking-[0.25em] text-slate-400">
                                        {item.product.sku}
                                    </p>
                                    <p className="mt-2 text-sm text-slate-500">
                                        Qty {item.quantity}
                                    </p>
                                </div>
                                <p className="text-sm font-semibold text-slate-900">
                                    {formatCurrency(item.line_total)}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 space-y-3 text-sm">
                        <div className="flex justify-between text-slate-500">
                            <span>Subtotal</span>
                            <span>{formatCurrency(cart.subtotal)}</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                            <span>Shipping Fee</span>
                            <span>{formatCurrency(cart.shipping_fee)}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-slate-900">
                            <span>Total</span>
                            <span>{formatCurrency(cart.total)}</span>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="mt-8 w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Place Order
                    </button>
                </aside>
            </form>
        </StoreLayout>
    );
}
