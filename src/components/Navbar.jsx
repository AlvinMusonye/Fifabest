import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/program', label: 'The Program' },
  { to: '/foundation', label: 'Foundation' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

const linkClass = ({ isActive }) =>
  `font-semibold transition-colors ${
    isActive ? 'text-brand-blue' : 'text-ink hover:text-brand-blue'
  }`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2.5 text-2xl font-extrabold" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-red to-brand-blue text-lg">⚽</span>
          <span>Fifa<span className="text-brand-red">Best</span></span>
        </Link>

        <button
          className="flex flex-col gap-1.5 p-1.5 md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-0.5 w-6 rounded bg-ink transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`h-0.5 w-6 rounded bg-ink transition-opacity ${open ? 'opacity-0' : ''}`} />
          <span className={`h-0.5 w-6 rounded bg-ink transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>

        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/donate" className="btn btn-primary px-6 py-2.5">Donate</Link>
        </nav>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="flex flex-col gap-1 border-b border-slate-200 bg-white px-5 pb-6 pt-2 shadow-lg md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `w-full py-2.5 font-semibold ${isActive ? 'text-brand-blue' : 'text-ink'}`
              }
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <Link to="/donate" className="btn btn-primary mt-2 justify-center" onClick={() => setOpen(false)}>
            Donate
          </Link>
        </nav>
      )}
    </header>
  )
}
