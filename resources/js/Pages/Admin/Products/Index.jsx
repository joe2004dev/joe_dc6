import Pagination from '@/Components/Pagination';
import AdminLayout from '@/Layouts/AdminLayout';
import { formatCurrency } from '@/lib/format';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function AdminProductsIndex({ products, filters }) {
    const [search, setSearch] = useState(filters.search);

    const submit = (event) => {
        event.preventDefault();
        router.get(route('admin.products.index'), { search }, { preserveState: true, replace: true });
    };

    return (
        <AdminLayout title="Product Management">
            <Head title="Manage Products" />

            <section className="panel p-8">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <form onSubmit={submit} className="flex flex-1 gap-3">
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search products..."
                            className="w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        />
                        <button
                            type="submit"
                            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white"
                        >
                            Search
                        </button>
                    </form>

                    <Link
                        href={route('admin.products.create')}
                        className="rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Add Product
                    </Link>
                </div>

                <div className="mt-8 overflow-x-auto">
                    <table className="min-w-full text-left text-sm">
                        <thead className="border-b border-slate-200 text-slate-400">
                            <tr>
                                <th className="pb-4">Product</th>
                                <th className="pb-4">Category</th>
                                <th className="pb-4">Price</th>
                                <th className="pb-4">Stock</th>
                                <th className="pb-4">Availability</th>
                                <th className="pb-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.data.map((product) => (
                                <tr key={product.id} className="border-b border-slate-100">
                                    <td className="py-4">
                                        <div className="flex items-center gap-4">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                className="h-16 w-16 rounded-2xl object-cover"
                                            />
                                            <div>
                                                <p className="font-semibold text-slate-900">
                                                    {product.name}
                                                </p>
                                                <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                                                    {product.sku}
                                                </p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4 text-slate-600">{product.category}</td>
                                    <td className="py-4 text-slate-600">
                                        {formatCurrency(product.price)}
                                    </td>
                                    <td className="py-4 text-slate-600">{product.stock_quantity}</td>
                                    <td className="py-4">
                                        <button
                                            type="button"
                                            onClick={() => router.patch(route('admin.products.toggle', product.id))}
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                product.is_active
                                                    ? 'bg-emerald-100 text-emerald-700'
                                                    : 'bg-slate-100 text-slate-600'
                                            }`}
                                        >
                                            {product.is_active ? 'Active' : 'Hidden'}
                                        </button>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex gap-3">
                                            <Link
                                                href={route('admin.products.edit', product.id)}
                                                className="text-sm font-medium text-blue-700"
                                            >
                                                Edit
                                            </Link>
                                            <button
                                                type="button"
                                                onClick={() => router.delete(route('admin.products.destroy', product.id))}
                                                className="text-sm font-medium text-red-500"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <Pagination links={products.links} />
            </section>
        </AdminLayout>
    );
}
