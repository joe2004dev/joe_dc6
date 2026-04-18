import Pagination from '@/Components/Pagination';
import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency, statusClasses } from '@/lib/format';
import { Head, Link, router } from '@inertiajs/react';

export default function AdminOrdersIndex({ orders, filters, statuses }) {
    return (
        <AdminLayout title="Order Management">
            <Head title="Manage Orders" />

            <section className="panel p-8">
                <div className="flex flex-wrap gap-3">
                    <button
                        type="button"
                        onClick={() => router.get(route('admin.orders.index'))}
                        className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                            !filters.status ? 'bg-blue-700 text-white' : 'border border-slate-200 bg-white text-slate-600'
                        }`}
                    >
                        All
                    </button>
                    {statuses.map((status) => (
                        <button
                            key={status}
                            type="button"
                            onClick={() => router.get(route('admin.orders.index'), { status })}
                            className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                                filters.status === status
                                    ? 'bg-blue-700 text-white'
                                    : 'border border-slate-200 bg-white text-slate-600'
                            }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                <div className="mt-8 overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                        <thead className="border-b border-slate-200 text-slate-400">
                            <tr>
                                <th className="pb-4">Order</th>
                                <th className="pb-4">Customer</th>
                                <th className="pb-4">Payment</th>
                                <th className="pb-4">Status</th>
                                <th className="pb-4">Total</th>
                                <th className="pb-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {orders.data.map((order) => (
                                <tr key={order.id} className="border-b border-slate-100">
                                    <td className="py-4 font-semibold text-slate-900">
                                        {order.order_number}
                                    </td>
                                    <td className="py-4 text-slate-600">{order.customer}</td>
                                    <td className="py-4 text-slate-600">
                                        {order.payment_method.replaceAll('_', ' ')}
                                    </td>
                                    <td className="py-4">
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses(order.status)}`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="py-4 text-slate-600">
                                        {formatCurrency(order.total_amount)}
                                    </td>
                                    <td className="py-4">
                                        <Link
                                            href={route('admin.orders.show', order.id)}
                                            className="text-sm font-medium text-blue-700"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination links={orders.links} />
            </section>
        </AdminLayout>
    );
}
