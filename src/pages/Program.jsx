import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

const groups = [
  { tag: 'Ages 5–8', title: 'Little Kickers', text: 'Fun-first sessions focused on coordination, sharing and falling in love with the ball.' },
  { tag: 'Ages 9–12', title: 'Junior Squad', text: 'Core skills, small-sided games and the basics of teamwork and positioning.' },
  { tag: 'Ages 13–17', title: 'Youth Academy', text: 'Tactical play, fitness and leadership — plus mentorship on and off the pitch.' },
]

const perks = [
  'Certified, background-checked coaches',
  'Safe, inclusive and welcoming for all abilities',
  'Kits, balls and water provided',
  'Life skills: teamwork, discipline and respect',
]

const schedule = [
  ['Monday', 'Skills & drills', '4:00 – 5:30 PM'],
  ['Wednesday', 'Team play', '4:00 – 5:30 PM'],
  ['Saturday', 'Match day', '9:00 – 11:00 AM'],
]

export default function Program() {
  return (
    <>
      <PageHero
        eyebrow="The Program"
        title="A football home for every kid"
        subtitle="Free, coach-led training that helps children build skills, fitness, friendships and confidence — no matter their background or ability."
      />

      <section className="py-16 sm:py-18">
        <div className="mx-auto grid max-w-6xl items-center gap-11 px-5 md:grid-cols-2">
          <div>
            <span className="eyebrow mb-3">Why join</span>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Play, learn and belong</h2>
            <p className="mt-3 text-lg text-muted">
              Every child deserves a place to play. Our program blends real
              football coaching with mentorship and care, so kids grow as
              players and as people.
            </p>
            <ul className="mt-5 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5.5 w-5.5 shrink-0 place-items-center rounded-full bg-brand-red text-xs font-bold text-white">✓</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-secondary mt-6">Register a child</Link>
          </div>
          <div className="grid min-h-[300px] place-items-center rounded-3xl border border-slate-200 bg-gradient-to-br from-brand-red/10 to-brand-blue/15 text-8xl">⚽</div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <span className="eyebrow mb-3">Age groups</span>
            <h2 className="text-3xl font-extrabold sm:text-4xl">Something for every age</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {groups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <span className="mb-3 inline-block rounded-full bg-brand-blue/10 px-3 py-1 text-xs font-bold text-brand-blue">{g.tag}</span>
                <h3 className="mb-1.5 text-xl font-bold">{g.title}</h3>
                <p className="text-muted">{g.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <div className="text-center">
            <span className="eyebrow mb-3">Weekly schedule</span>
            <h2 className="text-3xl font-extrabold sm:text-4xl">When we train</h2>
          </div>
          <div className="mx-auto mt-8 max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-brand-blue/5 text-left text-sm uppercase tracking-wide">
                  <th className="p-4">Day</th><th className="p-4">Focus</th><th className="p-4">Time</th>
                </tr>
              </thead>
              <tbody>
                {schedule.map((row) => (
                  <tr key={row[0]} className="border-t border-slate-200">
                    <td className="p-4 font-semibold">{row[0]}</td>
                    <td className="p-4">{row[1]}</td>
                    <td className="p-4">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
