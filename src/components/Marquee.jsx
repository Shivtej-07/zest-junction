import { useLang } from '../lib/lang.jsx'

export default function Marquee() {
  const { t } = useLang()
  const items = [...t.marqueeItems, ...t.marqueeItems]

  return (
    <div
      className="relative overflow-hidden border-y border-cream/10 bg-onyx/75 py-4"
      aria-label="Restaurant highlights ticker"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-obsidian to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-obsidian to-transparent" />

      <div className="animate-marquee items-center gap-8">
        {items.map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-lg tracking-[0.06em] text-cream/90">
              {text}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-copper/80" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  )
}
