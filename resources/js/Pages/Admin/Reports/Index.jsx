import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency } from '@/lib/format';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminReportsIndex({
    summary,
    daily_sales,
    status_breakdown,
    top_products,
    top_customers,
    low_stock_products,
    filters,
    pdf_url,
}) {
    const [range, setRange] = useState(filters);
    const maxRevenue = Math.max(...daily_sales.map((item) => item.revenue), 1);

    const submit = (event) => {
        event.preventDefault();
        router.get(route('admin.reports.index'), range, { preserveState: true, replace: true });
    };

    return (
        <AdminLayout title="Sales & Operations Reports">
            <Head title="Reports" />

            <section className="panel p-8">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
                    <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
                        <div>
                            <label className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                From
                            </label>
                            <input
                                type="date"
                                value={range.from}
                                onChange={(event) => setRange((current) => ({ ...current, from: event.target.value }))}
                                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                            />
                        </div>
                        <div>
                            <label className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                To
                            </label>
                            <input
                                type="date"
                                value={range.to}
                                onChange={(event) => setRange((current) => ({ ...current, to: event.target.value }))}
                                className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                            />
                        </div>
                        <button
                            type="submit"
                            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white md:self-end"
                        >
                            Refresh Report
                        </button>
                    </form>

                    <a
                        href={pdf_url}
                        className="rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white"
                    >
                        Download PDF
                    </a>
                </div>
            </section>

            <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {[
                    ['Revenue', formatCurrency(summary.revenue)],
                    ['Orders', summary.orders_count],
                    ['Customers', summary.customers_count],
                    ['Average Order', formatCurrency(summary.average_order_value)],
                ].map(([label, value]) => (
                    <div key={label} className="panel p-6">
                        <p className="text-sm uppercase tracking-[0.35em] text-slate-400">
                            {label}
                        </p>
                        <p className="mt-4 font-['Sora'] text-3xl font-bold text-slate-900">
                            {value}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-8 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
                <section className="panel p-8">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Daily Sales Trend
                    </h2>
                    <div className="mt-8 grid gap-4">
                        {daily_sales.map((item) => (
                            <div key={item.day}>
                                <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
                                    <span>{item.day}</span>
                                    <span>
                                        {formatCurrency(item.revenue)} - {item.orders_count} orders
                                    </span>
                                </div>
                                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-blue-700"
                                        style={{ width: `${(item.revenue / maxRevenue) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="panel p-8">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Status Breakdown
                    </h2>
                    <div className="mt-6 space-y-4">
                        {status_breakdown.map((item) => (
                            <div key={item.status} className="rounded-2xl bg-slate-50 p-4">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold text-slate-900">
                                        {item.status.toUpperCase()}
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        {item.orders_count} orders
                                    </p>
                                </div>
                                <p className="mt-2 text-sm text-blue-700">
                                    {formatCurrency(item.revenue)}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <div className="mt-8 grid gap-8 xl:grid-cols-2">
                <section className="panel p-8">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Top Products
                    </h2>
                    <div className="mt-6 overflow-x-auto">
                        <table className="min-w-full text-left text-sm">
                            <thead className="border-b border-slate-200 text-slate-400">
                                <tr>
                                    <th className="pb-4">Product</th>
                                    <th className="pb-4">Category</th>
                                    <th className="pb-4">Units</th>
                                    <th className="pb-4">Revenue</th>
                                </tr>
                            </thead>
                            <tbody>
                                {top_products.map((product) => (
                                    <tr key={`${product.sku}-${product.product_name}`} className="border-b border-slate-100">
                                        <td className="py-4">
                                            <p className="font-semibold text-slate-900">{product.product_name}</p>
                                            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                                {product.sku}
                                            </p>
                                        </td>
                                        <td className="py-4 text-slate-600">{product.category_name}</td>
                                        <td className="py-4 text-slate-600">{product.units_sold}</td>
                                        <td className="py-4 text-slate-600">
                                            {formatCurrency(product.revenue)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="panel p-8">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Top Customers
                    </h2>
                    <div className="mt-6 space-y-4">
                        {top_customers.map((customer) => (
                            <div key={customer.id} className="rounded-2xl bg-slate-50 p-4">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="font-semibold text-slate-900">{customer.name}</p>
                                        <p className="text-sm text-slate-500">{customer.email}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-blue-700">
                                            {formatCurrency(customer.revenue)}
                                        </p>
                                        <p className="text-sm text-slate-500">
                                            {customer.orders_count} orders
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <section className="panel mt-8 p-8">
                <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                    Low Stock Watchlist
                </h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {low_stock_products.map((product) => (
                        <div key={product.id} className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                            <p className="font-semibold text-slate-900">{product.name}</p>
                            <p className="mt-2 text-sm text-slate-500">{product.category}</p>
                            <p className="mt-3 text-sm text-amber-700">
                                {product.stock_quantity} left - threshold {product.low_stock_threshold}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </AdminLayout>
    );
}
