export default function PageHero({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-blue to-brand-blue-deep py-16 text-white sm:py-20">
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[radial-gradient(circle_at_center,rgba(225,29,42,0.5),transparent_70%)]" />
      <div className="relative z-10 mx-auto max-w-6xl px-5">
        {eyebrow && (
          <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.14em] text-red-200">
            {eyebrow}
          </span>
        )}
        <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-3 max-w-[62ch] text-lg text-slate-200">{subtitle}</p>}
      </div>
    </section>
  )
}
