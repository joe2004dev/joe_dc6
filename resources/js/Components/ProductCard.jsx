import { Link, router, usePage } from '@inertiajs/react';

function price(value) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
    }).format(value);
}

export default function ProductCard({ product }) {
    const { auth } = usePage().props;

    const addToCart = () => {
        router.post(
            route('cart.store', product.id),
            { quantity: 1 },
            { preserveScroll: true },
        );
    };

    return (
        <div className="panel overflow-hidden">
            <Link href={route('products.show', product.slug)} className="block">
                <img
                    src={product.image}
                    alt={product.name}
                    className="h-52 w-full object-cover"
                />
            </Link>

            <div className="space-y-4 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-slate-400">
                    <span>{product.category}</span>
                    <span>{product.stock_quantity ?? 'Limited'} in stock</span>
                </div>

                <div>
                    <Link
                        href={route('products.show', product.slug)}
                        className="font-['Sora'] text-lg font-semibold text-slate-900"
                    >
                        {product.name}
                    </Link>
                    <p className="mt-2 text-sm text-slate-500">
                        {product.short_description ?? 'Reliable fitment and workshop-ready quality.'}
                    </p>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <div>
                        <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                            {product.brand ?? 'MotoParts'}
                        </p>
                        <p className="mt-1 font-['Sora'] text-xl font-bold text-blue-700">
                            {price(product.price)}
                        </p>
                    </div>

                    {auth.user ? (
                        <button
                            type="button"
                            onClick={addToCart}
                            className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Add to Cart
                        </button>
                    ) : (
                        <Link
                            href={route('login')}
                            className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                        >
                            Login to Buy
                        </Link>
                    )}
                </div>
            </div>
        </div>
    );
}
