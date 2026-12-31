import { motion } from 'framer-motion'
import { signatureHighlights } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { ArrowUpRight, WhatsAppIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Highlights() {
  const { lang, t } = useLang()

  return (
    <section id="highlights" className="relative bg-ivory py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
            {t.highlightsEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[0.01em] text-maroon sm:text-5xl">
            {t.highlightsTitle}
          </h2>
          <div className="ornament-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          </div>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-taupe sm:text-base">
            {t.highlightsSub}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {signatureHighlights.map((item, i) => {
            const isCake = item.action === 'whatsapp-cake'
            return (
              <Reveal key={item.id} delay={i * 0.1}>
                <motion.article
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-borderline bg-paper shadow-card transition-all duration-300 hover:border-brass/70 hover:shadow-elevated"
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={item.image}
                      alt={lang === 'hi' ? item.titleHi : item.titleEn}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                    <span
                      className={`absolute left-4 top-4 rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white shadow-sm ${
                        isCake ? 'bg-maroon' : 'bg-forest'
                      }`}
                    >
                      {lang === 'hi' ? item.tagHi : item.tagEn}
                    </span>

                    {item.price && (
                      <span className="absolute bottom-4 right-4 rounded-full border border-brass/40 bg-paper/95 px-3.5 py-1 font-display text-lg font-bold text-maroon shadow-sm backdrop-blur-sm">
                        {item.price}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-maroon">
                      {lang === 'hi' ? item.titleHi : item.titleEn}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-taupe">
                      {lang === 'hi' ? item.descHi : item.descEn}
                    </p>

                    <div className="mt-6 flex items-center justify-between border-t border-borderline/80 pt-4">
                      <span className="text-[11px] font-medium text-taupe">
                        {lang === 'hi' ? item.metaHi : item.metaEn}
                      </span>

                      <a
                        href={isCake ? waLink(t.cakeWaMsg) : '#menu'}
                        target={isCake ? '_blank' : undefined}
                        rel={isCake ? 'noreferrer' : undefined}
                        className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.12em] text-maroon transition hover:text-forest"
                      >
                        {isCake ? (
                          <>
                            <WhatsAppIcon className="h-3.5 w-3.5" />
                            {t.orderCakeWa}
                          </>
                        ) : (
                          <>
                            {t.seeMenu}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </>
                        )}
                      </a>
                    </div>
                  </div>
                </motion.article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
