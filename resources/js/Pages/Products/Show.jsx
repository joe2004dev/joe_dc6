import ProductCard from '@/Components/ProductCard';
import StoreLayout from '@/Layouts/StoreLayout';
import { formatCurrency } from '@/lib/format';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function ProductShow({ product, relatedProducts }) {
    const [quantity, setQuantity] = useState(1);
    const { auth } = usePage().props;

    const addToCart = () => {
        router.post(
            route('cart.store', product.id),
            { quantity },
            { preserveScroll: true },
        );
    };

    return (
        <StoreLayout>
            <Head title={product.name} />

            <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
                <div className="panel overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="h-full min-h-[420px] w-full object-cover"
                    />
                </div>

                <div className="panel p-8">
                    <p className="text-sm uppercase tracking-[0.35em] text-blue-700">
                        {product.category}
                    </p>
                    <h1 className="mt-4 font-['Sora'] text-4xl font-bold text-slate-900">
                        {product.name}
                    </h1>
                    <p className="mt-4 text-sm leading-7 text-slate-500">
                        {product.short_description}
                    </p>

                    <div className="mt-8 grid gap-4 rounded-[1.75rem] bg-slate-50 p-5 sm:grid-cols-2">
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                                Price
                            </p>
                            <p className="mt-2 font-['Sora'] text-3xl font-bold text-blue-700">
                                {formatCurrency(product.price)}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                                Stock
                            </p>
                            <p className="mt-2 text-lg font-semibold text-slate-900">
                                {product.stock_quantity > 0
                                    ? `${product.stock_quantity} units available`
                                    : 'Out of stock'}
                            </p>
                        </div>
                    </div>

                    <div className="mt-8 grid gap-4 sm:grid-cols-[120px_1fr]">
                        <div>
                            <label className="text-xs uppercase tracking-[0.3em] text-slate-400">
                                Quantity
                            </label>
                            <input
                                type="number"
                                min="1"
                                max={product.stock_quantity}
                                value={quantity}
                                onChange={(event) =>
                                    setQuantity(Number(event.target.value))
                                }
                                className="mt-3 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm"
                            />
                        </div>

                        <div className="flex items-end gap-3">
                            {auth.user ? (
                                <button
                                    type="button"
                                    onClick={addToCart}
                                    disabled={product.stock_quantity === 0}
                                    className="w-full rounded-2xl bg-slate-950 px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white disabled:opacity-40"
                                >
                                    Add to Cart
                                </button>
                            ) : (
                                <Link
                                    href={route('login')}
                                    className="w-full rounded-2xl bg-slate-950 px-6 py-4 text-center text-sm font-semibold uppercase tracking-[0.25em] text-white"
                                >
                                    Login to Continue
                                </Link>
                            )}
                        </div>
                    </div>

                    <div className="mt-8 border-t border-slate-200 pt-8">
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                            Description
                        </p>
                        <p className="mt-4 text-sm leading-8 text-slate-600">
                            {product.description}
                        </p>
                        <p className="mt-6 text-sm text-slate-500">SKU: {product.sku}</p>
                        <p className="mt-2 text-sm text-slate-500">
                            Brand: {product.brand || 'MotoParts'}
                        </p>
                    </div>
                </div>
            </div>

            <section className="mt-16">
                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-blue-700">
                            Related
                        </p>
                        <h2 className="mt-3 font-['Sora'] text-3xl font-bold text-slate-900">
                            More in {product.category}
                        </h2>
                    </div>
                </div>

                <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {relatedProducts.map((item) => (
                        <ProductCard key={item.id} product={item} />
                    ))}
                </div>
            </section>
        </StoreLayout>
    );
}
