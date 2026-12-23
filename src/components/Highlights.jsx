import { motion } from 'framer-motion'
import { business, signatureHighlights } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { ArrowUpRight } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Highlights() {
  const { lang, t } = useLang()

  return (
    <section id="highlights" className="relative bg-obsidian py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cream/10" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-copper">
            {t.highlightsEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-[0.02em] text-cream sm:text-5xl">
            {t.highlightsTitle}
          </h2>
          <div className="copper-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            {t.highlightsSub}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {signatureHighlights.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.12}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-cream/10 bg-onyx transition-colors duration-300 hover:border-copper/35"
              >
                {/* Dish Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={lang === 'cz' ? item.titleCz : item.titleEn}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-onyx via-onyx/20 to-transparent" />

                  {/* Tag Badge */}
                  <span className="absolute left-4 top-4 rounded-full border border-copper/45 bg-obsidian/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber backdrop-blur-md">
                    {lang === 'cz' ? item.tagCz : item.tagEn}
                  </span>

                  {/* Price pill if officially known from menu */}
                  {item.price && (
                    <span className="absolute bottom-4 right-4 rounded-full border border-gold/40 bg-obsidian/88 px-3.5 py-1 font-display text-lg font-semibold text-gold backdrop-blur-md">
                      {item.price}
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-2xl font-medium text-cream transition-colors group-hover:text-amber">
                    {lang === 'cz' ? item.titleCz : item.titleEn}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                    {lang === 'cz' ? item.descCz : item.descEn}
                  </p>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
                    <span className="text-[11px] uppercase tracking-[0.14em] text-cream/55">
                      {item.allergens
                        ? `${t.allergenPrefix}: ${item.allergens}`
                        : lang === 'cz'
                          ? 'Zeptejte se na cenu'
                          : 'House highlight'}
                    </span>

                    <a
                      href={item.anchor === '#order' ? business.orderUrl : item.anchor}
                      target={item.anchor === '#order' ? '_blank' : undefined}
                      rel={item.anchor === '#order' ? 'noreferrer' : undefined}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.15em] text-copper transition hover:text-gold"
                    >
                      {item.anchor === '#order' ? t.orderOnline : lang === 'cz' ? 'Do menu' : 'See menu'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
