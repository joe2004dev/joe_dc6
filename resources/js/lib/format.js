export function formatCurrency(value) {
    return new Intl.NumberFormat('en-PH', {
        style: 'currency',
        currency: 'PHP',
    }).format(Number(value || 0));
}

export function statusClasses(status) {
    const palette = {
        pending: 'bg-amber-100 text-amber-700',
        paid: 'bg-sky-100 text-sky-700',
        shipped: 'bg-violet-100 text-violet-700',
        completed: 'bg-emerald-100 text-emerald-700',
    };

    return palette[status] ?? 'bg-slate-100 text-slate-700';
}
