import { useState } from 'react'
import PageHero from '../components/PageHero'

const details = [
  { icon: '📍', label: 'Visit', value: 'Community Grounds, Nairobi, Kenya' },
  { icon: '✉️', label: 'Email', value: 'hello@fifabest.org' },
  { icon: '📞', label: 'Call', value: '+254 700 000 000' },
  { icon: '🕘', label: 'Hours', value: 'Mon–Sat · 8:00 AM – 6:00 PM' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', reason: 'register', message: '' })
  const [sent, setSent] = useState(false)

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's get your child playing"
        subtitle="Register a child, volunteer, partner with us or just say hello — we'd love to hear from you."
      />

      <section className="py-16 sm:py-18">
        <div className="mx-auto grid max-w-6xl items-start gap-9 px-5 md:grid-cols-[0.8fr_1.2fr]">
          {/* Details */}
          <div className="grid gap-4">
            {details.map((d) => (
              <div key={d.label} className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-red/10 to-brand-blue/10 text-xl">{d.icon}</span>
                <div>
                  <div className="text-sm font-bold uppercase tracking-wide text-brand-blue">{d.label}</div>
                  <div className="text-muted">{d.value}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            {sent ? (
              <div className="py-10 text-center">
                <div className="mb-2.5 text-5xl">✅</div>
                <h2 className="text-2xl font-extrabold">Message sent!</h2>
                <p className="mt-2 text-muted">
                  Thanks {form.name || 'there'} — we'll get back to you shortly.
                </p>
                <p className="mt-1 text-sm text-muted">(Demo form — wire it to email or a backend to receive messages.)</p>
                <button className="btn btn-ghost mt-4" onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    type="text" placeholder="Full name" required
                    value={form.name} onChange={update('name')}
                    className="rounded-xl border-2 border-slate-200 p-3.5 outline-none focus:border-brand-blue"
                  />
                  <input
                    type="email" placeholder="Email address" required
                    value={form.email} onChange={update('email')}
                    className="rounded-xl border-2 border-slate-200 p-3.5 outline-none focus:border-brand-blue"
                  />
                </div>
                <select
                  value={form.reason} onChange={update('reason')}
                  className="rounded-xl border-2 border-slate-200 bg-white p-3.5 outline-none focus:border-brand-blue"
                >
                  <option value="register">Register a child</option>
                  <option value="volunteer">Volunteer</option>
                  <option value="partner">Partner / sponsor</option>
                  <option value="other">Something else</option>
                </select>
                <textarea
                  rows="5" placeholder="Your message" required
                  value={form.message} onChange={update('message')}
                  className="resize-y rounded-xl border-2 border-slate-200 p-3.5 outline-none focus:border-brand-blue"
                />
                <button type="submit" className="btn btn-primary w-full justify-center">Send message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
