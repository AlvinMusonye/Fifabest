import { Link } from 'react-router-dom'

const cols = [
  {
    title: 'Explore',
    links: [
      { to: '/program', label: 'The Program' },
      { to: '/foundation', label: 'Foundation' },
      { to: '/gallery', label: 'Gallery' },
      { to: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { to: '/donate', label: 'Donate' },
      { to: '/program', label: 'Register a child' },
      { to: '/contact', label: 'Volunteer' },
      { to: '/contact', label: 'Partner with us' },
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="mt-10 bg-brand-blue-deep text-slate-300">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 pb-10 pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <div className="mb-3.5 flex items-center gap-2.5 text-xl font-extrabold text-white">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-red to-brand-blue">⚽</span>
            <span>Fifa<span className="text-brand-red">Best</span></span>
          </div>
          <p className="max-w-[34ch] text-slate-400">
            Building brighter futures for kids through football — one training,
            one match, one child at a time.
          </p>
        </div>

        {cols.map((col) => (
          <div key={col.title} className="flex flex-col gap-2.5">
            <h4 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-white">{col.title}</h4>
            {col.links.map((l) => (
              <Link key={l.label} to={l.to} className="text-slate-400 transition-colors hover:text-white">
                {l.label}
              </Link>
            ))}
          </div>
        ))}

        <div className="flex flex-col gap-2.5">
          <h4 className="mb-1.5 text-sm font-bold uppercase tracking-wide text-white">Contact</h4>
          <a href="mailto:hello@fifabest.org" className="text-slate-400 transition-colors hover:text-white">hello@fifabest.org</a>
          <a href="tel:+254700000000" className="text-slate-400 transition-colors hover:text-white">+254 700 000 000</a>
          <span className="text-slate-400">Nairobi, Kenya</span>
          <div className="mt-2 flex gap-2.5">
            {['IG', 'FB', 'X'].map((s) => (
              <a
                key={s}
                href="#"
                aria-label={s}
                className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold text-white transition-colors hover:bg-brand-red"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 text-center text-sm text-slate-400 sm:flex-row sm:justify-between sm:text-left">
          <span>© {year} FifaBest Foundation. All rights reserved.</span>
          <span>Made with ❤️ for the kids.</span>
        </div>
      </div>
    </footer>
  )
}
