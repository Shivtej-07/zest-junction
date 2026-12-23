import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { vegetarianMainCourses } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { FlameIcon, WhatsAppIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function VegMenu() {
  const { lang, t } = useLang()
  const [filter, setFilter] = useState('all')
  const [selectedDish, setSelectedDish] = useState(null)

  const filtered = useMemo(() => {
    switch (filter) {
      case 'paneer':
        return vegetarianMainCourses.filter((d) => d.category === 'paneer')
      case 'classic':
        return vegetarianMainCourses.filter((d) => d.category === 'classic')
      case 'spicy':
        return vegetarianMainCourses.filter((d) => d.spice >= 2)
      case 'dairyfree':
        return vegetarianMainCourses.filter((d) => !d.allergens)
      default:
        return vegetarianMainCourses
    }
  }, [filter])

  return (
    <section
      id="veg-menu"
      className="relative overflow-hidden bg-obsidian py-24 lg:py-32"
    >
      {/* Subtle overhead spice & slate background image */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/menu-bg.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/65 to-obsidian" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-5 lg:px-8">
        <Reveal className="mb-10 text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-copper">
            {t.menuEyebrow}
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-muted sm:text-base">{t.menuLead}</p>
        </Reveal>

        {/* Clean Filter Tabs */}
        <Reveal delay={0.08} className="mb-9 flex flex-wrap items-center justify-center gap-2">
          {t.filters.map((f) => {
            const active = filter === f.id
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors sm:px-5 ${
                  active
                    ? 'text-obsidian'
                    : 'border border-cream/15 bg-onyx/60 text-cream/75 hover:border-copper/50 hover:text-cream'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menu-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-copper"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            )
          })}
        </Reveal>

        {/* Clean, airy, framed Menu Card */}
        <Reveal delay={0.12}>
          <div className="relative rounded-3xl border border-copper/25 bg-onyx/80 p-6 backdrop-blur-md shadow-card sm:p-10 lg:p-14">
            {/* Header */}
            <div className="text-center">
              <h2 className="font-display text-3xl font-medium tracking-[0.08em] text-copper sm:text-4xl lg:text-[2.85rem]">
                {t.menuTitle}
              </h2>
              <p className="mt-2 font-display text-xl italic tracking-[0.03em] text-cream/85 sm:text-2xl">
                {t.menuSubtitle}
              </p>
              <div className="copper-divider mt-4">
                <span className="h-1.5 w-1.5 rounded-full bg-copper/80" />
              </div>
            </div>

            {/* Dish Rows */}
            <div className="mt-10 divide-y divide-cream/[0.06]">
              <AnimatePresence mode="popLayout">
                {filtered.map((dish, idx) => {
                  const isOpen = selectedDish === dish.name
                  const askMsg =
                    lang === 'cz'
                      ? `Dobrý den, mám dotaz k jídlu ${dish.name} (${dish.price}) v Zest Junction.`
                      : `Hello! I'd like to ask about / order ${dish.name} (${dish.price}) at Zest Junction.`

                  return (
                    <motion.div
                      key={dish.name}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, delay: idx * 0.02 }}
                      onClick={() => setSelectedDish(isOpen ? null : dish.name)}
                      className={`group cursor-pointer rounded-lg px-3 py-4 transition-colors duration-300 sm:px-5 ${
                        isOpen ? 'bg-copper/[0.07]' : 'hover:bg-cream/[0.025]'
                      }`}
                    >
                      <div className="flex items-baseline">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="font-display text-lg font-medium tracking-[0.08em] text-cream transition-colors group-hover:text-copper sm:text-[1.3rem]">
                            {dish.name}
                          </h3>
                          {dish.featured && (
                            <span className="rounded-full border border-copper/35 px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.16em] text-copper">
                              {t.chefPick}
                            </span>
                          )}
                          {dish.spice > 1 && (
                            <span
                              className="inline-flex items-center text-spice"
                              title={`${t.spiceLabel}: ${dish.spice}/3`}
                            >
                              {Array.from({ length: dish.spice }).map((_, s) => (
                                <FlameIcon key={s} className="h-3 w-3" />
                              ))}
                            </span>
                          )}
                        </div>

                        <span className="menu-leader" aria-hidden="true" />

                        <span className="shrink-0 font-display text-lg font-medium tracking-[0.04em] text-gold sm:text-[1.35rem]">
                          {dish.price}
                        </span>
                      </div>

                      <div className="mt-1.5 text-xs leading-relaxed text-cream/70 sm:text-[13px]">
                        {dish.allergens && (
                          <span className="mr-2 text-[11px] text-copper/85">
                            {t.allergenPrefix}: {dish.allergens} ·
                          </span>
                        )}
                        <span>{lang === 'cz' ? dish.cz : dish.en}</span>
                        <span className="mx-2 hidden text-cream/25 md:inline">|</span>
                        <span className="block italic text-muted md:inline">
                          {lang === 'cz' ? dish.en : dish.cz}
                        </span>
                      </div>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-cream/10 pt-3">
                              <span className="text-[11px] text-muted">
                                {dish.veganFriendly
                                  ? lang === 'cz'
                                    ? 'Bez uvedených mléčných alergenů · Vhodné pro úpravu vegan'
                                    : 'No dairy allergens listed · Ask staff for vegan preparation'
                                  : lang === 'cz'
                                    ? 'Připravováno čerstvě na míru ostrosti'
                                    : 'Freshly prepared to your preferred spice level'}
                              </span>
                              <a
                                href={waLink(askMsg)}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1.5 rounded-full border border-copper/45 px-3.5 py-1.5 text-[11px] font-medium text-copper transition hover:bg-copper hover:text-obsidian"
                              >
                                <WhatsAppIcon className="h-3.5 w-3.5" />
                                {lang === 'cz' ? 'Zeptat se přes WhatsApp' : 'Ask on WhatsApp'}
                              </a>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </div>

            <div className="mt-10 border-t border-cream/10 pt-6 text-center text-xs leading-relaxed text-muted">
              {t.menuFootNote}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
