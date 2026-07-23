import PageHero from '../components/PageHero'

const items = [
  { emoji: '⚽', caption: 'Saturday match day' },
  { emoji: '🏆', caption: 'Junior league champions' },
  { emoji: '🤾', caption: 'Goalkeeper training' },
  { emoji: '🥅', caption: 'First goal celebrations' },
  { emoji: '🏃', caption: 'Speed & agility drills' },
  { emoji: '🤝', caption: 'Team huddle' },
  { emoji: '🎽', caption: 'New kit day' },
  { emoji: '🌟', caption: 'Player of the month' },
]

export default function Gallery() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from the pitch"
        subtitle="Smiles, goals and growth. A glimpse into the energy our kids bring to every session."
      />
      <section className="py-16 sm:py-18">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((it) => (
              <figure key={it.caption} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="grid aspect-square place-items-center bg-gradient-to-br from-brand-red/10 to-brand-blue/15 text-6xl">
                  {it.emoji}
                </div>
                <figcaption className="p-4 text-center font-semibold text-ink">{it.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-7 text-center text-muted">
            Swap these placeholders with real photos in{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-sm">src/pages/Gallery.jsx</code>.
          </p>
        </div>
      </section>
    </>
  )
}
