import FlashBanner from '@/Components/FlashBanner';
import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';

export default function AdminLayout({ title, children }) {
    const { auth } = usePage().props;
    const permissions = auth.user?.permissions ?? [];
    const navigation = [
        {
            label: 'Dashboard',
            route: 'admin.dashboard',
            visible: permissions.includes('view_reports'),
        },
        {
            label: 'Products',
            route: 'admin.products.index',
            visible: permissions.includes('manage_products'),
        },
        {
            label: 'Orders',
            route: 'admin.orders.index',
            visible: permissions.includes('manage_orders'),
        },
        {
            label: 'Reports',
            route: 'admin.reports.index',
            visible: permissions.includes('view_reports'),
        },
        {
            label: 'Users',
            route: 'admin.users.index',
            visible: permissions.includes('manage_users'),
        },
        { label: 'Storefront', route: 'home', visible: true },
    ].filter((item) => item.visible);

    return (
        <div className="min-h-screen bg-slate-100">
            <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
                <aside className="bg-slate-950 px-6 py-8 text-white">
                    <Link href={route('admin.dashboard')}>
                        <ApplicationLogo className="[&_*]:text-white" />
                    </Link>

                    <nav className="mt-12 space-y-2">
                        {navigation.map((item) => (
                            <Link
                                key={item.route}
                                href={route(item.route)}
                                className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-300">
                        <p className="font-semibold text-white">{auth.user?.name}</p>
                        <p className="mt-1">{auth.user?.email}</p>
                        <p className="mt-2 text-xs uppercase tracking-[0.25em] text-slate-400">
                            {auth.user?.role_label}
                        </p>
                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="mt-4 rounded-2xl bg-blue-700 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-white"
                        >
                            Logout
                        </Link>
                    </div>
                </aside>

                <div className="p-6 lg:p-10">
                    <div className="mb-8 flex items-end justify-between gap-4">
                        <div>
                            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">
                                Admin Panel
                            </p>
                            <h1 className="mt-2 font-['Sora'] text-3xl font-bold text-slate-900">
                                {title}
                            </h1>
                        </div>
                    </div>

                    <FlashBanner />
                    {children}
                </div>
            </div>
        </div>
    );
}
