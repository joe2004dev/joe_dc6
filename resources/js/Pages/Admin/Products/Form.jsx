import InputError from '@/Components/InputError';
import AdminLayout from '@/Layouts/AdminLayout';
import { Head, useForm } from '@inertiajs/react';

export default function AdminProductForm({ mode, product, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: product?.category_id ?? categories[0]?.id ?? '',
        name: product?.name ?? '',
        sku: product?.sku ?? '',
        brand: product?.brand ?? '',
        short_description: product?.short_description ?? '',
        description: product?.description ?? '',
        price: product?.price ?? '',
        stock_quantity: product?.stock_quantity ?? 0,
        low_stock_threshold: product?.low_stock_threshold ?? 5,
        is_featured: product?.is_featured ? 1 : 0,
        is_active: product?.is_active ?? true ? 1 : 0,
        image: null,
    });

    const submit = (event) => {
        event.preventDefault();
        const url =
            mode === 'create'
                ? route('admin.products.store')
                : route('admin.products.update', product.id);

        post(url, { forceFormData: true });
    };

    return (
        <AdminLayout title={mode === 'create' ? 'Add Product' : 'Edit Product'}>
            <Head title={mode === 'create' ? 'Add Product' : 'Edit Product'} />

            <form onSubmit={submit} className="panel p-8">
                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Category
                        </label>
                        <select
                            value={data.category_id}
                            onChange={(event) => setData('category_id', event.target.value)}
                            className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        >
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        <InputError message={errors.category_id} className="mt-2" />
                    </div>

                    {[
                        ['name', 'Product Name'],
                        ['sku', 'SKU'],
                        ['brand', 'Brand'],
                        ['price', 'Price'],
                        ['stock_quantity', 'Stock Quantity'],
                        ['low_stock_threshold', 'Low Stock Threshold'],
                    ].map(([field, label]) => (
                        <div key={field}>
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

                    <div className="md:col-span-2">
                        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Short Description
                        </label>
                        <input
                            value={data.short_description}
                            onChange={(event) => setData('short_description', event.target.value)}
                            className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        />
                        <InputError message={errors.short_description} className="mt-2" />
                    </div>

                    <div className="md:col-span-2">
                        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Description
                        </label>
                        <textarea
                            rows="6"
                            value={data.description}
                            onChange={(event) => setData('description', event.target.value)}
                            className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        />
                        <InputError message={errors.description} className="mt-2" />
                    </div>

                    <div className="md:col-span-2">
                        <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Product Image
                        </label>
                        <input
                            type="file"
                            onChange={(event) => setData('image', event.target.files[0])}
                            className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                        />
                        <InputError message={errors.image} className="mt-2" />
                        {product?.image && (
                            <img
                                src={product.image}
                                alt={product.name}
                                className="mt-4 h-40 w-40 rounded-3xl object-cover"
                            />
                        )}
                    </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-6">
                    <label className="flex items-center gap-3 text-sm text-slate-600">
                        <input
                            type="checkbox"
                            checked={Boolean(data.is_featured)}
                            onChange={(event) => setData('is_featured', event.target.checked ? 1 : 0)}
                        />
                        Featured Product
                    </label>
                    <label className="flex items-center gap-3 text-sm text-slate-600">
                        <input
                            type="checkbox"
                            checked={Boolean(data.is_active)}
                            onChange={(event) => setData('is_active', event.target.checked ? 1 : 0)}
                        />
                        Available for Sale
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="mt-8 rounded-2xl bg-blue-700 px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                >
                    {mode === 'create' ? 'Create Product' : 'Save Changes'}
                </button>
            </form>
        </AdminLayout>
    );
}
