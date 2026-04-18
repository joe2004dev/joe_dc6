import ApplicationLogo from "@/Components/ApplicationLogo";
import { Link } from "@inertiajs/react";

export default function GuestLayout({ children }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(37,99,235,0.5),_transparent_35%),linear-gradient(160deg,_#0f172a,_#020617)]" />
            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-white shadow-[0_40px_120px_-40px_rgba(15,23,42,0.8)] lg:grid-cols-[1.05fr_0.95fr]">
                <div className="hidden bg-blue-700 p-10 text-white lg:flex lg:flex-col lg:justify-between">
                    <div>
                        <p className="text-sm uppercase tracking-[0.35em] text-blue-100">
                            MotoParts
                        </p>
                        <h1 className="mt-6 font-['Sora'] text-4xl font-bold leading-tight">
                            Premium auto parts for every garage.
                        </h1>
                        <p className="mt-4 max-w-md text-sm text-blue-100">
                            Browse brake kits, engine essentials, suspension
                            upgrades, and electrical components with a clean
                            checkout flow and admin-ready inventory tools.
                        </p>
                    </div>

                    <div className="grid gap-3 text-sm text-blue-100">
                        <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                            Same-day dispatch on selected parts
                        </div>
                        <div className="rounded-2xl border border-white/20 bg-white/10 p-4">
                            Structured admin dashboard for products and orders
                        </div>
                    </div>
                </div>

                <div className="p-6 sm:p-10">
                    <div>
                        <Link href="/">
                            <ApplicationLogo />
                        </Link>
                    </div>

                    <div className="mt-10 w-full max-w-md">{children}</div>
                </div>
            </div>
        </div>
    );
}
