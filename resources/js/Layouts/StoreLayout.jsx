import ApplicationLogo from '@/Components/ApplicationLogo';
import FlashBanner from '@/Components/FlashBanner';
import { Link, usePage } from '@inertiajs/react';

export default function StoreLayout({ children }) {
    const { auth, cartCount } = usePage().props;

    return (
        <div className="min-h-screen bg-transparent">
            <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur">
                <div className="container-shell flex h-20 items-center justify-between gap-6">
                    <Link href={route('home')}>
                        <ApplicationLogo />
                    </Link>

                    <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
                        <Link href={route('home')} className="transition hover:text-blue-700">
                            Home
                        </Link>
                        <Link href={route('products.index')} className="transition hover:text-blue-700">
                            Products
                        </Link>
                        <a href="#categories" className="transition hover:text-blue-700">
                            Categories
                        </a>
                        <a href="#contact" className="transition hover:text-blue-700">
                            Contact
                        </a>
                    </nav>

                    <div className="flex items-center gap-3">
                        {auth.user ? (
                            <>
                                <Link
                                    href={route('cart.show')}
                                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                                >
                                    Cart ({cartCount})
                                </Link>
                                <Link
                                    href={route('orders.index')}
                                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
                                >
                                    My Orders
                                </Link>
                                {auth.user.role === 'admin' && (
                                    <Link
                                        href={route('admin.dashboard')}
                                        className="rounded-2xl border border-blue-200 px-4 py-3 text-sm font-medium text-blue-700"
                                    >
                                        Admin
                                    </Link>
                                )}
                                <Link
                                    href={route('logout')}
                                    method="post"
                                    as="button"
                                    className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white"
                                >
                                    Logout
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href={route('login')}
                                    className="rounded-2xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700"
                                >
                                    Login
                                </Link>
                                <Link
                                    href={route('register')}
                                    className="rounded-2xl bg-blue-700 px-4 py-3 text-sm font-medium text-white"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <main className="container-shell py-8">
                <FlashBanner />
                {children}
            </main>

            <footer id="contact" className="mt-16 bg-slate-950 text-white">
                <div className="container-shell grid gap-10 py-14 md:grid-cols-4">
                    <div>
                        <p className="font-['Sora'] text-2xl font-bold">MotoParts</p>
                        <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
                            Your trusted store for performance-ready auto parts, workshop
                            essentials, and reliable maintenance components.
                        </p>
                    </div>
                    <div>
                        <p className="font-semibold text-white">Quick Links</p>
                        <div className="mt-4 space-y-3 text-sm text-slate-400">
                            <Link href={route('home')} className="block">
                                Home
                            </Link>
                            <Link href={route('products.index')} className="block">
                                Products
                            </Link>
                            <Link href={route('login')} className="block">
                                Login
                            </Link>
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold text-white">Customer Care</p>
                        <div className="mt-4 space-y-3 text-sm text-slate-400">
                            <p>Shipping Info</p>
                            <p>Returns</p>
                            <p>Order Support</p>
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold text-white">Contact</p>
                        <div className="mt-4 space-y-3 text-sm text-slate-400">
                            <p>support@motoparts.test</p>
                            <p>+63 900 000 0000</p>
                            <p>123 Auto Street, Motor City</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
