import Pagination from '@/Components/Pagination';
import ProductCard from '@/Components/ProductCard';
import SectionHeading from '@/Components/SectionHeading';
import StoreLayout from '@/Layouts/StoreLayout';
import { Head, router } from '@inertiajs/react';
import { useState } from 'react';

export default function ProductsIndex({ products, categories, filters }) {
    const [search, setSearch] = useState(filters.search);
    const [category, setCategory] = useState(filters.category);
    const [sort, setSort] = useState(filters.sort);

    const applyFilters = (event) => {
        event.preventDefault();
        router.get(
            route('products.index'),
            {
                search,
                category,
                sort,
            },
            { preserveState: true, replace: true },
        );
    };

    return (
        <StoreLayout>
            <Head title="Products" />

            <section className="panel p-8">
                <SectionHeading
                    eyebrow="Catalog"
                    title="MotoParts Product Listing"
                    description="Search by part name or SKU, filter by category, and sort by the products that matter most to your build."
                    align="left"
                />

                <form
                    onSubmit={applyFilters}
                    className="mt-8 grid gap-4 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-5 lg:grid-cols-[1.6fr_1fr_1fr_auto]"
                >
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search parts, brands, or SKU..."
                        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    />

                    <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="">All categories</option>
                        {categories.map((item) => (
                            <option key={item.id} value={item.slug}>
                                {item.name}
                            </option>
                        ))}
                    </select>

                    <select
                        value={sort}
                        onChange={(event) => setSort(event.target.value)}
                        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
                    >
                        <option value="featured">Featured</option>
                        <option value="price_asc">Price: Low to High</option>
                        <option value="price_desc">Price: High to Low</option>
                        <option value="newest">Newest</option>
                    </select>

                    <button
                        type="submit"
                        className="rounded-2xl bg-blue-700 px-5 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Filter
                    </button>
                </form>
            </section>

            <section className="mt-10">
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {products.data.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                {products.data.length === 0 && (
                    <div className="panel mt-8 p-10 text-center text-slate-500">
                        No products matched your filters.
                    </div>
                )}

                <Pagination links={products.links} />
            </section>
        </StoreLayout>
    );
}
