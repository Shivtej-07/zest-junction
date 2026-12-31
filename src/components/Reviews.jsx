import { motion } from 'framer-motion'
import { business, reviews } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { ArrowUpRight, QuoteIcon, StarIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Reviews() {
  const { t } = useLang()

  return (
    <section
      id="reviews"
      className="relative overflow-hidden border-y border-borderline bg-sand/75 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
              {t.reviewsEyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold text-maroon sm:text-5xl">
              {t.reviewsTitle}
            </h2>
            <p className="mt-3 max-w-xl text-sm text-taupe sm:text-base">{t.reviewsSub}</p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-brass/35 bg-paper px-6 py-4 shadow-card">
            <div className="font-display text-4xl font-bold text-maroon">5.0</div>
            <div>
              <div className="flex items-center gap-1 text-brass">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="h-4 w-4" />
                ))}
              </div>
              <p className="mt-1 text-xs font-medium text-taupe">{business.districtShort}</p>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {reviews.map((rev, i) => (
            <Reveal key={rev.author} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="flex h-full flex-col rounded-2xl border border-borderline bg-paper p-7 shadow-card transition-all hover:border-brass/65 hover:shadow-elevated"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-ink">{rev.author}</h3>
                    <p className="mt-0.5 text-[11px] text-taupe">
                      {rev.meta} · {rev.when}
                    </p>
                  </div>
                  <QuoteIcon className="h-7 w-7 shrink-0 text-brass/40" />
                </div>

                <div className="mt-3 flex items-center gap-1 text-brass">
                  {[...Array(rev.rating)].map((_, idx) => (
                    <StarIcon key={idx} className="h-3.5 w-3.5" />
                  ))}
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink/85">
                  “{rev.quote}”
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {rev.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-forest/20 bg-forest-soft px-3 py-1 text-[10px] font-semibold text-forest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.18} className="mt-10 text-center">
          <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="btn-secondary">
            {t.readMoreOnMaps}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
