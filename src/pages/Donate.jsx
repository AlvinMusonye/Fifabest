import { useState } from 'react'
import PageHero from '../components/PageHero'

const presets = [10, 25, 50, 100]
const impactFor = (amount) => {
  if (amount >= 100) return 'funds a full season of training for a child'
  if (amount >= 50) return 'provides boots and a jersey for one player'
  if (amount >= 25) return 'covers a month of nutritious post-training meals'
  if (amount >= 10) return 'buys a football for a whole team'
  return 'still makes a real difference'
}

const impactList = [
  ['$10', 'a football for a whole team'],
  ['$25', 'a month of meals for a player'],
  ['$50', 'boots and a jersey'],
  ['$100', 'a full season of training'],
]

export default function Donate() {
  const [amount, setAmount] = useState(25)
  const [custom, setCustom] = useState('')
  const [frequency, setFrequency] = useState('once')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const value = custom ? Number(custom) || 0 : amount

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <>
        <PageHero eyebrow="Thank you" title="You just changed a child's story" />
        <section className="py-16 sm:py-18">
          <div className="mx-auto max-w-2xl px-5 text-center">
            <div className="mb-2.5 text-6xl">💙</div>
            <h2 className="text-3xl font-extrabold">Thank you, {name || 'friend'}!</h2>
            <p className="mx-auto mt-3 max-w-[52ch] text-lg text-muted">
              Your {frequency === 'monthly' ? 'monthly ' : ''}gift of{' '}
              <strong className="text-ink">${value}</strong> {impactFor(value)}. A
              confirmation would be sent to {email || 'your email'}.
            </p>
            <p className="mt-2 text-sm text-muted">
              This is a demo form — connect a payment provider (Stripe, PayPal,
              M-Pesa) to accept real donations.
            </p>
            <button className="btn btn-ghost mt-4" onClick={() => setSubmitted(false)}>
              Make another donation
            </button>
          </div>
        </section>
      </>
    )
  }

  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Give a child the game"
        subtitle="Every shilling goes toward kits, meals, coaching and scholarships. Choose an amount and see the impact instantly."
      />

      <section className="py-16 sm:py-18">
        <div className="mx-auto grid max-w-6xl items-start gap-9 px-5 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Form */}
          <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="mb-6 grid grid-cols-2 gap-2 rounded-full bg-slate-100 p-1.5">
              {['once', 'monthly'].map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFrequency(f)}
                  className={`rounded-full py-2.5 font-bold capitalize transition ${
                    frequency === f ? 'bg-brand-blue text-white shadow' : 'text-muted'
                  }`}
                >
                  {f === 'once' ? 'One-time' : 'Monthly'}
                </button>
              ))}
            </div>

            <label className="mb-2.5 block text-sm font-bold">Choose an amount</label>
            <div className="grid grid-cols-4 gap-2.5">
              {presets.map((p) => {
                const active = !custom && amount === p
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => { setAmount(p); setCustom('') }}
                    className={`rounded-xl border-2 py-3.5 text-lg font-bold transition ${
                      active ? 'border-brand-red bg-brand-red/10 text-brand-red' : 'border-slate-200 hover:border-brand-blue'
                    }`}
                  >
                    ${p}
                  </button>
                )
              })}
            </div>

            <label htmlFor="custom" className="mb-2.5 mt-4.5 block text-sm font-bold">Or enter a custom amount</label>
            <div className="flex items-center gap-1.5 rounded-xl border-2 border-slate-200 px-3.5 focus-within:border-brand-blue">
              <span className="font-bold text-muted">$</span>
              <input
                id="custom"
                type="number"
                min="1"
                placeholder="Other amount"
                value={custom}
                onChange={(e) => setCustom(e.target.value)}
                className="w-full bg-transparent py-3.5 text-lg outline-none"
              />
            </div>

            <div className="mt-5 grid gap-3">
              <input
                type="text"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="rounded-xl border-2 border-slate-200 p-3.5 outline-none focus:border-brand-blue"
              />
              <input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="rounded-xl border-2 border-slate-200 p-3.5 outline-none focus:border-brand-blue"
              />
            </div>

            <button
              type="submit"
              disabled={value <= 0}
              className="btn btn-primary mt-5.5 w-full justify-center text-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
            >
              Donate ${value}{frequency === 'monthly' ? ' / month' : ''}
            </button>
            <p className="mt-3 text-center text-sm text-muted">🔒 Demo form — no real payment is processed.</p>
          </form>

          {/* Impact panel */}
          <aside className="rounded-2xl bg-gradient-to-br from-brand-blue to-brand-blue-deep p-8 text-white lg:sticky lg:top-24">
            <span className="mb-3 inline-block text-sm font-bold uppercase tracking-[0.14em] text-red-200">Your impact</span>
            <h2 className="text-2xl font-extrabold text-white">${value || 0} {impactFor(value)}</h2>
            <ul className="my-5 divide-y divide-white/15">
              {impactList.map(([amt, desc]) => (
                <li key={amt} className="py-3 text-slate-200">
                  <strong className="text-white">{amt}</strong> — {desc}
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-300">
              100% of donations go directly to the kids. Overhead is covered
              separately by our partners.
            </p>
          </aside>
        </div>
      </section>
    </>
  )
}
