import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { business, menuItems } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { PhoneIcon, WhatsAppIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function BhojanMenu() {
  const { lang, t } = useLang()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return menuItems.filter((item) => {
      const catMatch = filter === 'all' || item.category === filter
      if (!catMatch) return false
      if (!q) return true
      return (
        item.nameEn.toLowerCase().includes(q) ||
        item.nameHi.toLowerCase().includes(q) ||
        item.price.includes(q)
      )
    })
  }, [filter, query])

  return (
    <section
      id="menu"
      className="relative overflow-hidden border-y border-borderline bg-sand/75 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <Reveal className="mb-8 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
            {t.menuEyebrow}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-taupe sm:text-base">{t.menuLead}</p>
        </Reveal>

        {/* UX: Search Bar + Category Filter Pills */}
        <Reveal delay={0.06} className="mb-8 space-y-5">
          <div className="mx-auto max-w-md">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                lang === 'hi'
                  ? 'मेनू खोजें... (जैसे: पनीर, दाल, खीर)'
                  : 'Search dish... (e.g. Paneer, Dal, Roti, Kheer)'
              }
              className="w-full rounded-full border border-borderline bg-paper px-5 py-3 text-sm text-ink placeholder:text-taupe/75 shadow-sm outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/15"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {t.filters.map((f) => {
              const active = filter === f.id
              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:px-5 ${
                    active
                      ? 'text-white'
                      : 'border border-borderline bg-paper text-ink/80 hover:border-forest/50 hover:text-forest'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="menu-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-forest shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Bright Luxury Printed-Style Menu Sheet */}
        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border-2 border-brass/35 bg-paper p-6 shadow-elevated sm:p-10 lg:p-14">
            {/* Subtle inner decorative hairline */}
            <div className="pointer-events-none absolute inset-2.5 rounded-[1.2rem] border border-brass/20" />

            {/* Header */}
            <div className="relative text-center">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-forest/25 bg-forest-soft px-3.5 py-1 text-[11px] font-semibold text-forest">
                {/* Authentic Indian Pure Veg Square Mark */}
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-[2px] border border-forest">
                  <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                </span>
                {t.pureVegBadge}
              </div>

              <h2 className="font-display text-3xl font-bold tracking-[0.04em] text-maroon sm:text-4xl lg:text-[2.85rem]">
                {t.menuTitle}
              </h2>
              <p className="mt-1.5 font-display text-lg font-medium tracking-[0.06em] text-forest sm:text-xl">
                {t.menuSubtitle}
              </p>
              <div className="ornament-divider mt-4">
                <span className="h-2 w-2 rounded-full bg-brass" />
              </div>
            </div>

            {/* 2-Column Clean Dish Grid */}
            <div className="relative mt-10 grid gap-x-10 gap-y-0.5 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filtered.map((dish, idx) => {
                  const askMsg =
                    lang === 'hi'
                      ? `नमस्ते! मुझे ${dish.nameHi} (${dish.nameEn}) — ${dish.price} ऑर्डर करना है। (श्री अन्नपूर्णा भोजनालय)`
                      : `Hello! I would like to order ${dish.nameEn} (${dish.nameHi}) — ${dish.price} from Shree Annapurna Bhojnalaya.`

                  return (
                    <motion.a
                      key={dish.nameEn}
                      href={waLink(askMsg)}
                      target="_blank"
                      rel="noreferrer"
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.22, delay: Math.min(idx * 0.012, 0.2) }}
                      className="group flex flex-col justify-center rounded-xl border-b border-borderline/75 px-3 py-3.5 transition-colors hover:bg-sand/65"
                    >
                      <div className="flex items-baseline">
                        <div className="flex items-center gap-2.5">
                          <span
                            className="inline-flex h-3 w-3 shrink-0 items-center justify-center rounded-[2px] border border-forest/80"
                            title="Pure Veg"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-forest" />
                          </span>
                          <span className="font-display text-lg font-semibold text-ink transition-colors group-hover:text-maroon sm:text-[1.22rem]">
                            {lang === 'hi' ? dish.nameHi : dish.nameEn}
                          </span>
                          {dish.featured && (
                            <span className="rounded-full bg-brass-soft px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-maroon">
                              {t.chefPick}
                            </span>
                          )}
                        </div>
                        <span className="menu-leader" aria-hidden="true" />
                        <span className="shrink-0 font-display text-lg font-bold text-maroon sm:text-[1.25rem]">
                          {dish.price}
                        </span>
                      </div>

                      <div className="mt-0.5 flex items-center justify-between pl-5 text-xs text-taupe">
                        <span>{lang === 'hi' ? dish.nameEn : dish.nameHi}</span>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-forest opacity-0 transition-opacity group-hover:opacity-100">
                          <WhatsAppIcon className="h-3 w-3" />
                          {lang === 'hi' ? 'ऑर्डर करें' : 'Order'}
                        </span>
                      </div>
                    </motion.a>
                  )
                })}
              </AnimatePresence>
            </div>

            {filtered.length === 0 && (
              <div className="py-12 text-center text-sm text-taupe">
                {lang === 'hi'
                  ? 'कोई डिश नहीं मिली। कृपया दूसरा नाम खोजें।'
                  : 'No dishes found matching your search.'}
              </div>
            )}

            {/* Packing Charge + Catering Strip */}
            <div className="relative mt-10 grid gap-4 border-t border-borderline pt-7 md:grid-cols-12 md:items-stretch">
              <div className="flex flex-col justify-center rounded-2xl border border-brass/35 bg-brass-soft/65 px-5 py-4 text-center md:col-span-4">
                <div className="font-display text-3xl font-bold text-maroon">
                  {business.packingCharge}
                </div>
                <p className="mt-0.5 text-xs font-medium text-ink/85">{t.packingNote}</p>
              </div>

              <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-maroon px-6 py-5 text-center text-white shadow-soft sm:flex-row sm:text-left md:col-span-8">
                <div>
                  <p className="font-display text-xl font-semibold text-brass-light sm:text-2xl">
                    {t.cateringBannerTitle}
                  </p>
                  <p className="mt-0.5 text-xs text-white/90">{t.cateringBannerSub}</p>
                </div>
                <a
                  href={business.phoneHref}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold tracking-wide text-maroon transition hover:bg-brass-soft"
                >
                  <PhoneIcon className="h-3.5 w-3.5" />
                  {business.phoneRaw}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
