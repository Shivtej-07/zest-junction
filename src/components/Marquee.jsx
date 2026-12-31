import { useLang } from '../lib/lang.jsx'

export default function Marquee() {
  const { t } = useLang()
  const items = [...t.marqueeItems, ...t.marqueeItems]

  return (
    <div
      className="relative overflow-hidden border-y border-brass/30 bg-maroon py-3.5 text-white"
      aria-label="Restaurant highlights ticker"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-maroon to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-maroon to-transparent" />

      <div className="animate-marquee items-center gap-8">
        {items.map((text, idx) => (
          <div key={idx} className="flex items-center gap-8 whitespace-nowrap">
            <span className="font-display text-lg font-medium tracking-[0.04em] text-[#fdf7ee]">
              {text}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-brass-light" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  )
}
