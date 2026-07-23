import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const pillars = [
  { icon: '👕', title: 'Kits & gear', text: 'We equip every child with a jersey, boots and a ball so cost is never a barrier.' },
  { icon: '🍎', title: 'Meals & health', text: 'Nutritious snacks after training and basic health checks keep kids strong.' },
  { icon: '📚', title: 'Scholarships', text: 'Standout players and students receive school fee support to keep learning.' },
]

const impact = [
  { value: '450+', label: 'Children supported' },
  { value: '3,200', label: 'Meals served' },
  { value: '38', label: 'Scholarships funded' },
]

export default function Foundation() {
  return (
    <>
      <PageHero
        eyebrow="The Foundation"
        title="Changing lives beyond the pitch"
        subtitle="The FifaBest Foundation raises support so that football becomes a gateway to opportunity — nutrition, education and hope for kids who need it most."
      />

      <section className="py-16 sm:py-18">
        <div className="mx-auto grid max-w-6xl items-center gap-11 px-5 md:grid-cols-2">
          <div className="grid min-h-[300px] place-items-center rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-red/10 to-brand-blue/15 text-8xl">💙</div>
          <div>
            <span className="eyebrow mb-3">Our mission</span>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Every child, a fair start</h2>
            <p className="mt-3 text-lg text-muted">
              We believe talent is everywhere but opportunity is not. The
              foundation exists to close that gap — using the joy of football to
              feed, teach and uplift children in under-resourced communities.
            </p>
            <p className="mt-3 text-muted">
              Your donations are pooled into transparent programs that put kids
              first, from the boots on their feet to the books in their bags.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <span className="eyebrow mb-3">Where donations go</span>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Three ways we help</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((p) => (
              <div key={p.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="mb-3 text-3xl">{p.icon}</div>
                <h3 className="mb-1.5 text-xl font-bold">{p.title}</h3>
                <p className="text-muted">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid gap-6 md:grid-cols-3">
            {impact.map((s) => (
              <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
                <div className="text-4xl font-extrabold text-brand-red">{s.value}</div>
                <div className="font-semibold text-muted">{s.label}</div>
              </div>
            ))}
          </div>

          <blockquote className="mt-9 rounded-2xl border-l-4 border-brand-red bg-white p-7 text-lg italic shadow-sm">
            “Before FifaBest, my son had nowhere safe to play. Now he trains,
            eats well and dreams big. This program changed our family.”
            <cite className="mt-2.5 block font-bold not-italic text-brand-blue">— Amina, parent</cite>
          </blockquote>

          <div className="mt-9 text-center">
            <Link to="/donate" className="btn btn-primary">Support the foundation</Link>
          </div>
        </div>
      </section>
    </>
  )
}
