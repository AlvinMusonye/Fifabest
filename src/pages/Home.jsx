import { Link } from 'react-router-dom'

const highlights = [
  { icon: '⚽', title: 'Skills Training', text: 'Weekly coaching in dribbling, passing, teamwork and match play for ages 5–17.' },
  { icon: '🎓', title: 'School Support', text: 'We keep kids in school with mentorship, homework help and role models.' },
  { icon: '🤝', title: 'Community', text: 'A safe, inclusive space where every child belongs and grows in confidence.' },
  { icon: '💙', title: 'Foundation', text: 'Donations fund kits, meals and scholarships for children who need them most.' },
]

const stats = [
  { value: '450+', label: 'Kids in the program' },
  { value: '12', label: 'Community coaches' },
  { value: '6', label: 'Neighborhoods reached' },
  { value: '100%', label: 'Free to join' },
]

const steps = [
  { n: '01', title: 'Register a child', text: 'Sign your child up in minutes — no fees, all skill levels welcome.' },
  { n: '02', title: 'Train & play', text: 'Kids join weekly sessions and friendly matches led by caring coaches.' },
  { n: '03', title: 'Grow together', text: 'They build fitness, friendships, discipline and self-belief for life.' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[radial-gradient(1200px_500px_at_80%_-10%,rgba(11,79,162,0.12),transparent_60%),radial-gradient(900px_400px_at_-10%_20%,rgba(225,29,42,0.10),transparent_55%)] py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="eyebrow mb-3">Football for every kid</span>
            <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
              Where young players <span className="text-brand-red">grow</span> and dreams <span className="text-brand-blue">kick off</span>
            </h1>
            <p className="mt-4 max-w-[60ch] text-lg text-muted">
              FifaBest is a kids' football program and foundation. We give children
              a place to play, learn and belong — and your support keeps it free
              for the families who need it most.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link to="/donate" className="btn btn-primary">Donate now</Link>
              <Link to="/program" className="btn btn-ghost">Explore the program</Link>
            </div>
          </div>

          <div className="relative grid min-h-[300px] place-items-center md:min-h-[340px]">
            <div className="animate-[float_5s_ease-in-out_infinite] text-[9rem] drop-shadow-[0_24px_40px_rgba(11,79,162,0.35)] sm:text-[13rem]">⚽</div>
            <div className="absolute left-0 top-4 flex flex-col rounded-xl border-l-4 border-brand-red bg-white px-4 py-3 leading-tight shadow-xl">
              <strong>Next training</strong>
              <span className="text-sm text-muted">Sat · 9:00 AM</span>
            </div>
            <div className="absolute bottom-6 right-0 flex flex-col rounded-xl border-l-4 border-brand-blue bg-white px-4 py-3 leading-tight shadow-xl">
              <strong>450+ kids</strong>
              <span className="text-sm text-muted">playing & thriving</span>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-16 sm:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <span className="eyebrow mb-3">What we do</span>
            <h2 className="text-3xl font-extrabold sm:text-4xl">More than a game</h2>
            <p className="mx-auto mt-3 max-w-[60ch] text-lg text-muted">
              We use football to build healthier, happier and more hopeful kids.
            </p>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1.5 hover:shadow-xl">
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-red/10 to-brand-blue/10 text-2xl">{h.icon}</div>
                <h3 className="mb-2 text-xl font-bold">{h.title}</h3>
                <p className="text-muted">{h.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats band */}
      <section className="bg-gradient-to-br from-brand-red to-brand-blue-dark py-11 text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-5 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold sm:text-4xl">{s.value}</div>
              <div className="font-medium text-white/85">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 sm:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <span className="eyebrow mb-3">How it works</span>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Getting started is easy</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-slate-200 bg-white p-8">
                <span className="block text-5xl font-extrabold leading-none text-brand-blue/15">{s.n}</span>
                <h3 className="mb-2 mt-1.5 text-xl font-bold">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-br from-brand-blue to-brand-blue-deep px-8 py-10 text-center text-white shadow-xl sm:px-11 md:flex-row md:text-left">
            <div>
              <h2 className="text-3xl font-extrabold text-white">Help a child play</h2>
              <p className="mt-1.5 max-w-[52ch] text-slate-200">
                A small gift covers a jersey, a ball, or a season of training. Every donation goes straight to the kids.
              </p>
            </div>
            <Link to="/donate" className="btn btn-primary shrink-0">Donate today</Link>
          </div>
        </div>
      </section>
    </>
  )
}
