import Pagination from '@/Components/Pagination';
import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency, statusClasses } from '@/lib/format';
import { Head, Link } from '@inertiajs/react';

export default function OrdersIndex({ orders }) {
    return (
        <StoreLayout>
            <Head title="My Orders" />

            <section className="panel p-8">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-blue-700">
                            Customer Account
                        </p>
                        <h1 className="mt-3 font-['Sora'] text-3xl font-bold text-slate-900">
                            My Orders
                        </h1>
                        <p className="mt-3 text-sm leading-7 text-slate-500">
                            Review your current and previous MotoParts orders in one place.
                        </p>
                    </div>

                    <Link
                        href={route('products.index')}
                        className="rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Shop More
                    </Link>
                </div>

                {orders.data.length > 0 ? (
                    <>
                        <div className="mt-8 overflow-x-auto">
                            <table className="min-w-full text-left text-sm">
                                <thead className="border-b border-slate-200 text-slate-400">
                                    <tr>
                                        <th className="pb-4">Order Number</th>
                                        <th className="pb-4">Date</th>
                                        <th className="pb-4">Items</th>
                                        <th className="pb-4">Payment</th>
                                        <th className="pb-4">Status</th>
                                        <th className="pb-4">Total</th>
                                        <th className="pb-4">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.data.map((order) => (
                                        <tr key={order.id} className="border-b border-slate-100">
                                            <td className="py-4 font-semibold text-slate-900">
                                                {order.order_number}
                                            </td>
                                            <td className="py-4 text-slate-500">
                                                {order.created_at}
                                            </td>
                                            <td className="py-4 text-slate-500">
                                                {order.items_count}
                                            </td>
                                            <td className="py-4 text-slate-500">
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
                                                    href={route('orders.show', order.id)}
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
                    </>
                ) : (
                    <div className="mt-8 rounded-[1.75rem] border border-dashed border-slate-200 p-10 text-center">
                        <p className="font-['Sora'] text-2xl font-bold text-slate-900">
                            No orders yet
                        </p>
                        <p className="mt-3 text-sm text-slate-500">
                            Start shopping and your orders will appear here.
                        </p>
                        <Link
                            href={route('products.index')}
                            className="mt-6 inline-block rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                        >
                            Browse Products
                        </Link>
                    </div>
                )}
            </section>
        </StoreLayout>
    );
}
