export default function SectionHeading({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">{eyebrow}</p>}
      <h2 className="text-3xl font-bold leading-tight text-white md:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-base leading-relaxed text-slate-400 md:text-lg">{children}</p>}
    </div>
  );
}
