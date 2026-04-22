import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency, statusClasses } from '@/lib/format';
import { Head, Link } from '@inertiajs/react';

export default function OrderShow({ order }) {
    return (
        <StoreLayout>
            <Head title={`Order ${order.order_number}`} />

            <section className="panel mx-auto max-w-4xl p-8 md:p-10">
                <p className="text-sm uppercase tracking-[0.35em] text-blue-700">
                    Order Confirmation
                </p>
                <h1 className="mt-4 font-['Sora'] text-4xl font-bold text-slate-900">
                    Thank you for your order.
                </h1>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                    Your MotoParts order has been placed successfully and is currently pending review.
                </p>

                <div className="mt-8 grid gap-5 rounded-[1.75rem] bg-slate-50 p-6 md:grid-cols-3">
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Order Number
                        </p>
                        <p className="mt-2 font-semibold text-slate-900">{order.order_number}</p>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Status
                        </p>
                        <span
                            className={`mt-2 inline-flex rounded-full px-3 py-1 text-sm font-medium ${statusClasses(order.status)}`}
                        >
                            {order.status}
                        </span>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Total
                        </p>
                        <p className="mt-2 font-semibold text-slate-900">
                            {formatCurrency(order.total_amount)}
                        </p>
                    </div>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.85fr]">
                    <div>
                        <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                            Items Ordered
                        </h2>
                        <div className="mt-5 space-y-4">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex gap-4 rounded-2xl border border-slate-200 p-4">
                                    <img
                                        src={item.image}
                                        alt={item.product_name}
                                        className="h-20 w-20 rounded-2xl object-cover"
                                    />
                                    <div className="flex-1">
                                        <p className="font-semibold text-slate-900">{item.product_name}</p>
                                        <p className="mt-1 text-sm text-slate-500">{item.product_sku}</p>
                                        <p className="mt-2 text-sm text-slate-500">
                                            Qty {item.quantity} x {formatCurrency(item.unit_price)}
                                        </p>
                                    </div>
                                    <p className="font-semibold text-slate-900">
                                        {formatCurrency(item.line_total)}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="rounded-[1.75rem] border border-slate-200 p-6">
                        <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                            Delivery Details
                        </h2>
                        <p className="mt-5 text-sm text-slate-500">
                            {order.recipient_name}
                        </p>
                        <p className="mt-2 text-sm text-slate-500">{order.phone}</p>
                        <p className="mt-2 text-sm leading-7 text-slate-500">{order.address}</p>
                        <p className="mt-5 text-sm text-slate-500">
                            Payment Method: {order.payment_method.replaceAll('_', ' ')}
                        </p>
                        <p className="mt-2 text-sm text-slate-500">
                            Ordered At: {order.placed_at}
                        </p>

                        <div className="mt-8 space-y-3 text-sm">
                            <div className="flex justify-between text-slate-500">
                                <span>Subtotal</span>
                                <span>{formatCurrency(order.subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-slate-500">
                                <span>Shipping</span>
                                <span>{formatCurrency(order.shipping_fee)}</span>
                            </div>
                            <div className="flex justify-between font-semibold text-slate-900">
                                <span>Total</span>
                                <span>{formatCurrency(order.total_amount)}</span>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            <a
                                href={order.invoice_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700"
                            >
                                View Invoice
                            </a>
                            <a
                                href={order.invoice_pdf_url}
                                className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
                            >
                                Download PDF
                            </a>
                        </div>

                        <div className="mt-8 rounded-[1.5rem] border border-slate-200 p-5">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                Bonus QR Code
                            </p>
                            <img
                                src={order.qr_code_url}
                                alt="Order QR Code"
                                className="mt-4 h-40 w-40 rounded-3xl border border-slate-100 p-2"
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-8 rounded-[1.75rem] border border-slate-200 p-6">
                    <div className="flex items-center justify-between">
                        <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                            Status Timeline
                        </h2>
                        <span className="text-sm text-slate-500">
                            Observer-powered tracking
                        </span>
                    </div>

                    <div className="mt-5 grid gap-4 md:grid-cols-2">
                        {order.status_history.map((entry) => (
                            <div key={entry.id} className="rounded-2xl bg-slate-50 p-4">
                                <p className="font-semibold text-slate-900">
                                    {(entry.from_status ?? 'created').toUpperCase()} to {entry.to_status.toUpperCase()}
                                </p>
                                <p className="mt-2 text-sm text-slate-500">
                                    {entry.changed_by} on {entry.changed_at}
                                </p>
                                {entry.notes && (
                                    <p className="mt-2 text-sm text-slate-500">{entry.notes}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-10">
                    <Link
                        href={route('products.index')}
                        className="rounded-2xl bg-blue-700 px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </section>
        </StoreLayout>
    );
}
