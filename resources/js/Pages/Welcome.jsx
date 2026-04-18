import ProductCard from '@/Components/ProductCard';
import SectionHeading from '@/Components/SectionHeading';
import StoreLayout from '@/Layouts/StoreLayout';
import { Head, Link } from '@inertiajs/react';

function categoryBadge(category) {
    return (category.icon ?? category.name)
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
}

export default function Welcome({ hero, categories, featuredProducts, stats }) {
    return (
        <StoreLayout>
            <Head title="MotoParts" />

            <section className="grid gap-6 overflow-hidden rounded-[2rem] bg-blue-700 p-8 text-white shadow-[0_40px_90px_-45px_rgba(30,64,175,0.9)] lg:grid-cols-[1.1fr_0.9fr] lg:p-14">
                <div className="flex flex-col justify-center">
                    <p className="text-sm uppercase tracking-[0.4em] text-blue-100">
                        Premium Auto Parts
                    </p>
                    <h1 className="mt-6 max-w-xl font-['Sora'] text-4xl font-bold leading-tight md:text-6xl">
                        {hero.title}
                    </h1>
                    <p className="mt-6 max-w-xl text-base leading-8 text-blue-100">
                        {hero.description}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <Link
                            href={route('products.index')}
                            className="rounded-2xl bg-amber-400 px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-slate-950 transition hover:bg-amber-300"
                        >
                            Shop Now
                        </Link>
                        <a
                            href="#categories"
                            className="rounded-2xl border border-white/25 px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:bg-white/10"
                        >
                            Browse Catalog
                        </a>
                    </div>
                </div>

                <div className="relative flex min-h-[340px] items-center justify-center rounded-[2rem] border border-white/15 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.18),_transparent_45%),linear-gradient(180deg,_rgba(15,23,42,0.28),_rgba(15,23,42,0.08))]">
                    <img
                        src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1200&q=80"
                        alt="MotoParts hero"
                        className="h-full w-full rounded-[2rem] object-cover opacity-80"
                    />
                    <div className="absolute bottom-6 right-6 rounded-3xl border border-white/20 bg-slate-950/55 px-5 py-4 backdrop-blur">
                        <p className="text-xs uppercase tracking-[0.35em] text-blue-100">
                            MotoParts
                        </p>
                        <p className="mt-2 font-['Sora'] text-2xl font-semibold">
                            Workshop-ready inventory
                        </p>
                    </div>
                </div>
            </section>

            <section id="categories" className="mt-16">
                <SectionHeading
                    eyebrow="Collections"
                    title="Shop by Category"
                    description="Find the right fit for your vehicle with curated MotoParts categories."
                />

                <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                    {categories.map((category) => (
                        <Link
                            key={category.id}
                            href={route('products.index', { category: category.slug })}
                            className="panel group p-6 transition hover:-translate-y-1 hover:border-blue-200"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-sm font-bold text-blue-700">
                                {categoryBadge(category)}
                            </div>
                            <h3 className="mt-5 font-['Sora'] text-xl font-semibold text-slate-900">
                                {category.name}
                            </h3>
                            <p className="mt-3 text-sm leading-7 text-slate-500">
                                {category.tagline}
                            </p>
                            <p className="mt-5 text-sm font-medium text-blue-700">
                                {category.product_count} items available
                            </p>
                        </Link>
                    ))}
                </div>
            </section>

            <section className="mt-20">
                <SectionHeading
                    eyebrow="Featured"
                    title="Best-Selling Auto Parts"
                    description="Top-rated products trusted by garage owners, mechanics, and everyday drivers."
                />

                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {featuredProducts.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link
                        href={route('products.index')}
                        className="rounded-2xl border border-blue-200 bg-white px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-700 transition hover:border-blue-400"
                    >
                        View All Products
                    </Link>
                </div>
            </section>

            <section className="mt-20 grid gap-5 lg:grid-cols-3">
                {stats.map((item) => (
                    <div key={item.label} className="panel p-6">
                        <p className="text-sm uppercase tracking-[0.35em] text-blue-700">
                            {item.label}
                        </p>
                        <p className="mt-4 text-sm leading-7 text-slate-600">
                            {item.description}
                        </p>
                    </div>
                ))}
            </section>

            <section className="mt-20 overflow-hidden rounded-[2rem] bg-slate-950 px-8 py-12 text-center text-white">
                <p className="text-sm uppercase tracking-[0.35em] text-blue-200">
                    Ready to Build Your Cart?
                </p>
                <h2 className="mt-4 font-['Sora'] text-3xl font-bold md:text-4xl">
                    Start sourcing the right parts for your next job.
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300">
                    Browse our catalog, compare categories, and complete your order
                    through a polished MotoParts checkout flow.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Link
                        href={route('products.index')}
                        className="rounded-2xl bg-blue-700 px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Start Shopping
                    </Link>
                    <Link
                        href={route('register')}
                        className="rounded-2xl border border-white/20 px-6 py-4 text-sm font-semibold uppercase tracking-[0.25em] text-white"
                    >
                        Create Account
                    </Link>
                </div>
            </section>
        </StoreLayout>
    );
}
