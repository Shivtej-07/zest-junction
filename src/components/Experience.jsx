import { motion } from 'framer-motion'
import { serviceBadges } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { CardIcon, CheckIcon, SparkleIcon, TruckIcon, UtensilsIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

const icons = [TruckIcon, UtensilsIcon, SparkleIcon, CardIcon]

export default function Experience() {
  const { lang, t } = useLang()
  const data = serviceBadges[lang]

  return (
    <section className="relative bg-obsidian py-20 lg:py-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-copper/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-copper">
            {t.experienceEyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium text-cream sm:text-5xl">
            {t.experienceTitle}
          </h2>
          <div className="copper-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.experienceCards.map((card, i) => {
            const Icon = icons[i]
            const list = data[card.itemsKey]
            return (
              <Reveal key={card.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group h-full rounded-2xl border border-copper/20 bg-gradient-to-b from-onyx to-obsidian p-6 transition-colors duration-300 hover:border-copper/45"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-copper/30 bg-copper/10 text-amber transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-cream">
                    {card.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {list.map((entry) => (
                      <li key={entry} className="flex items-center gap-2.5 text-sm text-cream/75">
                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-copper/15 text-copper">
                          <CheckIcon className="h-2.5 w-2.5" />
                        </span>
                        {entry}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
