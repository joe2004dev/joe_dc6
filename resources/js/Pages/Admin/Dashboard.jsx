import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, statusClasses } from '@/lib/format';
import { Head, Link } from '@inertiajs/react';

export default function AdminDashboard({ metrics, salesByMonth, topCategories, recentOrders }) {
    const maxSales = Math.max(...salesByMonth.map((item) => item.total), 1);

    return (
        <AdminLayout title="Dashboard Overview">
            <Head title="Admin Dashboard" />

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {[
                    ['Total Sales', formatCurrency(metrics.sales)],
                    ['Total Orders', metrics.orders],
                    ['Total Customers', metrics.customers],
                    ['Low Stock Alert', metrics.lowStock],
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
                        Monthly Sales
                    </h2>
                    <div className="mt-8 grid gap-4">
                        {salesByMonth.map((item) => (
                            <div key={item.label}>
                                <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
                                    <span>{item.label}</span>
                                    <span>{formatCurrency(item.total)}</span>
                                </div>
                                <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className="h-full rounded-full bg-blue-700"
                                        style={{ width: `${(item.total / maxSales) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="panel p-8">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Top Categories
                    </h2>
                    <div className="mt-8 space-y-4">
                        {topCategories.map((item) => (
                            <div key={item.name} className="rounded-2xl bg-slate-50 p-4">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold text-slate-900">{item.name}</p>
                                    <p className="text-sm text-blue-700">
                                        {formatCurrency(item.revenue)}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>

            <section className="panel mt-8 p-8">
                <div className="flex items-center justify-between">
                    <h2 className="font-['Sora'] text-2xl font-bold text-slate-900">
                        Recent Orders
                    </h2>
                    <Link href={route('admin.orders.index')} className="text-sm font-medium text-blue-700">
                        Manage all orders
                    </Link>
                </div>

                <div className="mt-6 overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                        <thead className="border-b border-slate-200 text-slate-400">
                            <tr>
                                <th className="pb-4">Order</th>
                                <th className="pb-4">Customer</th>
                                <th className="pb-4">Status</th>
                                <th className="pb-4">Amount</th>
                                <th className="pb-4">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="border-b border-slate-100">
                                    <td className="py-4 font-semibold text-slate-900">
                                        {order.order_number}
                                    </td>
                                    <td className="py-4 text-slate-600">{order.customer}</td>
                                    <td className="py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses(order.status)}`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-slate-600">
                                        {formatCurrency(order.amount)}
                                    </td>
                                    <td className="py-4 text-slate-500">{order.date}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>
        </AdminLayout>
    );
}
