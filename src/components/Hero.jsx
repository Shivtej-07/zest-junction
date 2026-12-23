import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { ArrowUpRight, MapPinIcon, StarIcon, WhatsAppIcon } from './Icons.jsx'

export default function Hero() {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  // Gentle cinematic parallax on the full-bleed background image
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 40])

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-screen items-center overflow-hidden bg-obsidian pt-24 pb-20"
    >
      {/* Full-bleed atmospheric background image */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-bg.jpg"
          alt="Warm intimate interior and Indian dining table at Zest Junction Prague"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Soft, clean aesthetic gradient scrim for crisp legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-obsidian/92 via-obsidian/70 to-obsidian/30" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/55" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <motion.div style={{ y: contentY }} className="max-w-2xl">
          {/* Calm status + location line */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="mb-7 flex flex-wrap items-center gap-4 text-xs tracking-[0.14em] text-cream/85"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cream/20 bg-obsidian/45 px-3.5 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-veg" />
              {t.openNow}
            </span>
            <span className="inline-flex items-center gap-1.5 text-cream/80">
              <MapPinIcon className="h-3.5 w-3.5 text-copper" />
              {t.eyebrow}
            </span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-medium leading-[1.04] tracking-[0.01em] text-cream sm:text-6xl lg:text-[4.9rem]"
          >
            <span className="block">{t.heroTitleTop}</span>
            <span className="mt-1 block">
              <span className="italic text-copper">{t.heroTitleAccent}</span>{' '}
              <span>{t.heroTitleBottom}</span>
            </span>
          </motion.h1>

          {/* Minimal hairline */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="my-7 h-px w-20 origin-left bg-copper/70"
          />

          {/* Clean intro */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28 }}
            className="max-w-lg text-base leading-relaxed text-cream/82 sm:text-lg"
          >
            {t.heroIntro}
          </motion.p>

          {/* Simple Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a href={business.orderUrl} target="_blank" rel="noreferrer" className="btn-copper">
              {t.orderOnline}
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a href="#book" className="btn-outline">
              <WhatsAppIcon className="h-4 w-4 text-copper" />
              {t.reserveBtn}
            </a>
            <a
              href="#veg-menu"
              className="px-3 py-2 text-xs font-medium uppercase tracking-[0.18em] text-cream/80 transition hover:text-copper"
            >
              {t.exploreMenu} ↓
            </a>
          </motion.div>

          {/* Minimal transparent key facts row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center gap-x-9 gap-y-4 border-t border-cream/15 pt-7"
          >
            <div>
              <div className="flex items-center gap-1.5 font-display text-3xl font-medium text-gold">
                {business.rating}
                <StarIcon className="h-4 w-4 text-copper" />
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream/65">
                {t.ratingLabel}
              </p>
            </div>
            <div className="hidden h-9 w-px bg-cream/15 sm:block" />
            <div>
              <div className="font-display text-3xl font-medium text-cream">
                {business.priceRange}
              </div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream/65">
                {t.priceLabel}
              </p>
            </div>
            <div className="hidden h-9 w-px bg-cream/15 sm:block" />
            <div>
              <div className="font-display text-3xl font-medium text-cream">13+</div>
              <p className="text-[11px] uppercase tracking-[0.14em] text-cream/65">
                Veg Mains · Kč 159–199
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Delicate scroll line */}
      <motion.a
        href="#highlights"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.26em] text-cream/60 transition hover:text-copper lg:flex"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="h-7 w-px bg-gradient-to-b from-copper/80 to-transparent"
        />
      </motion.a>
    </section>
  )
}
