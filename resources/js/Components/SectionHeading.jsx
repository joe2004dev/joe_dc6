export default function SectionHeading({ eyebrow, title, description, align = 'center' }) {
    return (
        <div className={align === 'center' ? 'text-center' : ''}>
            {eyebrow && (
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-blue-700">
                    {eyebrow}
                </p>
            )}
            <h2 className="mt-3 font-['Sora'] text-3xl font-bold text-slate-900">
                {title}
            </h2>
            {description && (
                <p className="mt-3 text-sm leading-7 text-slate-500">
                    {description}
                </p>
            )}
        </div>
    );
}
