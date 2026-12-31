import { motion } from 'framer-motion'
import { serviceBadges } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { CardIcon, CheckIcon, SparkleIcon, TruckIcon, UtensilsIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

const icons = [UtensilsIcon, SparkleIcon, TruckIcon, CardIcon]

export default function Experience() {
  const { lang, t } = useLang()
  const data = serviceBadges[lang]

  return (
    <section className="relative bg-ivory py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
            {t.experienceEyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-maroon sm:text-5xl">
            {t.experienceTitle}
          </h2>
          <div className="ornament-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          </div>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.experienceCards.map((card, i) => {
            const Icon = icons[i]
            const list = data[card.itemsKey]
            const isGreen = i % 2 === 0
            return (
              <Reveal key={card.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                  className="group h-full rounded-2xl border border-borderline bg-paper p-6 shadow-card transition-all duration-300 hover:border-brass/65 hover:shadow-elevated"
                >
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
                      isGreen
                        ? 'bg-forest-soft text-forest'
                        : 'bg-brass-soft text-maroon'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                    {card.title}
                  </h3>
                  <ul className="mt-4 space-y-2.5">
                    {list.map((entry) => (
                      <li key={entry} className="flex items-center gap-2.5 text-sm text-taupe">
                        <span
                          className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            isGreen
                              ? 'bg-forest-soft text-forest'
                              : 'bg-brass-soft text-maroon'
                          }`}
                        >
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
