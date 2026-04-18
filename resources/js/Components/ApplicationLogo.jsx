export default function ApplicationLogo({ className = '' }) {
    return (
        <div className={`flex items-center gap-3 ${className}`}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-700 text-sm font-bold text-white shadow-lg shadow-blue-900/20">
                MP
            </div>
            <div>
                <div className="font-['Sora'] text-lg font-bold text-slate-900">
                    MotoParts
                </div>
                <div className="text-xs uppercase tracking-[0.35em] text-slate-500">
                    Auto Shop
                </div>
            </div>
        </div>
    );
}
