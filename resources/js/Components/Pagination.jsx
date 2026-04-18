import { Link } from '@inertiajs/react';

export default function Pagination({ links = [] }) {
    if (links.length <= 3) {
        return null;
    }

    return (
        <div className="mt-8 flex flex-wrap gap-2">
            {links.map((link, index) => (
                <Link
                    key={`${link.label}-${index}`}
                    href={link.url ?? '#'}
                    preserveScroll
                    className={`rounded-2xl px-4 py-2 text-sm transition ${
                        link.active
                            ? 'bg-blue-700 text-white'
                            : link.url
                              ? 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'
                              : 'cursor-not-allowed border border-slate-100 bg-slate-50 text-slate-300'
                    }`}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    );
}
