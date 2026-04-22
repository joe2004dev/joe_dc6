import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, statusClasses } from '@/lib/format';
import { Head, Link, useForm } from '@inertiajs/react';

export default function AdminOrderShow({ order, statuses }) {
    const { data, setData, patch, processing } = useForm({
        status: order.status,
    });

    const submit = (event) => {
        event.preventDefault();
        patch(route('admin.orders.update', order.id));
    };

    return (
        <AdminLayout title={`Order ${order.order_number}`}>
            <Head title={order.order_number} />

            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                <section className="panel p-8">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                                Customer Order
                            </p>
                            <h2 className="mt-3 font-['Sora'] text-3xl font-bold text-slate-900">
                                {order.order_number}
                            </h2>
                        </div>
                        <span
                            className={`rounded-full px-4 py-2 text-sm font-medium ${statusClasses(order.status)}`}
                        >
                            {order.status}
                        </span>
                    </div>

                    <div className="mt-8 space-y-4">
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
                </section>

                <aside className="space-y-8">
                    <div className="panel p-8">
                        <h3 className="font-['Sora'] text-2xl font-bold text-slate-900">
                            Order Details
                        </h3>
                        <div className="mt-6 space-y-3 text-sm text-slate-500">
                            <p>Customer: {order.customer}</p>
                            <p>Email: {order.email}</p>
                            <p>Recipient: {order.recipient_name}</p>
                            <p>Phone: {order.phone}</p>
                            <p>Address: {order.address}</p>
                            <p>Placed: {order.created_at}</p>
                            <p>Payment: {order.payment_method.replaceAll('_', ' ')}</p>
                        </div>

                        <div className="mt-6 space-y-3 text-sm">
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

                        <div className="mt-6 flex flex-wrap gap-3">
                            <a
                                href={order.invoice_url}
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700"
                            >
                                View Invoice
                            </a>
                            <a
                                href={order.invoice_pdf_url}
                                className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white"
                            >
                                Download PDF
                            </a>
                        </div>

                        <div className="mt-6 rounded-3xl border border-slate-200 p-4">
                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                Bonus QR Code
                            </p>
                            <img src={order.qr_code_url} alt="Order QR Code" className="mt-4 h-40 w-40 rounded-3xl border border-slate-100 p-2" />
                        </div>
                    </div>

                    <div className="panel p-8">
                        <div className="flex items-center justify-between">
                            <h3 className="font-['Sora'] text-2xl font-bold text-slate-900">
                                Status Timeline
                            </h3>
                            <Link href={route('admin.orders.index')} className="text-sm font-medium text-blue-700">
                                Back to orders
                            </Link>
                        </div>

                        <div className="mt-6 space-y-4">
                            {order.status_history.map((entry) => (
                                <div key={entry.id} className="rounded-2xl border border-slate-200 p-4">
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

                    <form onSubmit={submit} className="panel p-8">
                        <h3 className="font-['Sora'] text-2xl font-bold text-slate-900">
                            Update Status
                        </h3>
                        <select
                            value={data.status}
                            onChange={(event) => setData('status', event.target.value)}
                            className="mt-5 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        >
                            {statuses.map((status) => (
                                <option key={status} value={status}>
                                    {status}
                                </option>
                            ))}
                        </select>
                        <button
                            type="submit"
                            disabled={processing}
                            className="mt-6 rounded-2xl bg-blue-700 px-5 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                        >
                            Save Status
                        </button>
                    </form>
                </aside>
            </div>
        </AdminLayout>
    );
}
