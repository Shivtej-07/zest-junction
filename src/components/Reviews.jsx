import { motion } from 'framer-motion'
import { business, reviews, reviewTopics } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { ArrowUpRight, QuoteIcon, StarIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Reviews() {
  const { t } = useLang()

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-gradient-to-b from-obsidian via-[#0e0b08] to-obsidian py-24 lg:py-28"
    >
      <div className="hidden" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-copper">
              {t.reviewsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-medium text-cream sm:text-5xl">
              {t.reviewsTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-muted sm:text-base">{t.reviewsSub}</p>
          </div>

          {/* Animated rating card */}
          <div className="flex items-center gap-5 rounded-2xl border border-copper/35 bg-onyx/90 px-6 py-4 shadow-card">
            <div className="font-display text-5xl font-semibold text-gold">{business.rating}</div>
            <div>
              <div className="flex items-center gap-1 text-amber">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-1 text-xs font-medium text-cream/85">
                {business.reviewCount} Google reviews
              </p>
              <p className="text-[11px] text-muted">
                {business.priceRange} · {business.districtShort}
              </p>
            </div>
          </div>
        </Reveal>

        {/* Review topic mention pills */}
        <Reveal delay={0.1} className="mt-10">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
            {t.topicsTitle}
          </p>
          <div className="flex flex-wrap gap-2.5">
            {reviewTopics.map((topic, i) => (
              <motion.span
                key={topic.label}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -2 }}
                className="inline-flex items-center gap-2 rounded-full border border-copper/25 bg-onyx px-4 py-1.5 text-xs font-medium text-cream/85 transition hover:border-copper/60 hover:text-amber"
              >
                <span>{topic.label}</span>
                <span className="rounded-full bg-copper/20 px-1.5 py-0.5 text-[10px] font-semibold text-gold">
                  {topic.count}
                </span>
              </motion.span>
            ))}
          </div>
        </Reveal>

        {/* Real Guest Review Cards */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map((rev, i) => (
            <Reveal key={rev.author} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="flex h-full flex-col rounded-2xl border border-cream/10 bg-onyx/85 p-7 transition-colors hover:border-copper/35"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-medium text-cream">{rev.author}</h3>
                    <p className="mt-0.5 text-[11px] text-muted">
                      {rev.meta} · {rev.when}
                    </p>
                  </div>
                  <QuoteIcon className="h-7 w-7 shrink-0 text-copper/35" />
                </div>

                <div className="mt-3 flex items-center gap-1 text-amber">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <StarIcon key={idx} className="h-3.5 w-3.5" />
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-cream/82">
                  “{rev.quote}”
                </p>

                {/* Highlight chips */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {rev.dishes.map((d) => (
                    <span
                      key={d}
                      className="rounded-full border border-line bg-charcoal px-2.5 py-1 text-[10px] font-medium text-copper"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                {/* Owner Reply if present */}
                {rev.ownerReply && (
                  <div className="mt-5 rounded-xl border-l-2 border-copper bg-copper/[0.06] p-3.5 text-xs leading-relaxed text-cream/75">
                    <div className="mb-1 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-amber">
                      <span>{t.ownerResponseLabel}</span>
                      <span className="font-normal text-muted">{rev.ownerWhen}</span>
                    </div>
                    <p>{rev.ownerReply}</p>
                  </div>
                )}
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-10 text-center">
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-outline"
          >
            {t.readMoreOnMaps}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
