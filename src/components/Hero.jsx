import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { MapPinIcon, PhoneIcon, WhatsAppIcon } from './Icons.jsx'

export default function Hero() {
  const { t } = useLang()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 32])

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-maroon-dark pt-24 pb-20 lg:min-h-screen"
    >
      {/* Full-bleed atmospheric background photo */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-bg.jpg"
          alt="Warm dining atmosphere at Shree Annapurna Bhojnalaya & JOJO Bakery, Ramghat, Chitrakoot"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Rich warm maroon-espresso gradient scrim for crisp WCAG contrast */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2c0d0d]/92 via-[#2e1410]/74 to-[#1e130e]/28" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240b0b]/85 via-transparent to-[#240b0b]/35" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
        <motion.div style={{ y: contentY }} className="max-w-2xl">
          {/* Pure Veg + Location badges */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-7 flex flex-wrap items-center gap-3 text-xs font-medium"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 text-white shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#b9f0c8]" />
              {t.pureVegBadge}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/20 px-3.5 py-1.5 text-white/95 backdrop-blur-sm">
              <MapPinIcon className="h-3.5 w-3.5 text-brass-light" />
              {t.eyebrow}
            </span>
          </motion.div>

          {/* Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-semibold leading-[1.05] tracking-[0.01em] text-white sm:text-6xl lg:text-[4.6rem]"
          >
            <span className="block">{t.heroTitleTop}</span>
            <span className="mt-1 block">
              <span className="italic text-brass-light">{t.heroTitleAccent}</span>{' '}
              <span className="block sm:inline">{t.heroTitleBottom}</span>
            </span>
          </motion.h1>

          {/* Delicate Gold Line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.75, delay: 0.22 }}
            className="my-7 h-[2px] w-20 origin-left bg-brass-light"
          />

          {/* Clean Subcopy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="max-w-xl text-base leading-relaxed text-[#f7efe4]/92 sm:text-lg"
          >
            {t.heroIntro}
          </motion.p>

          {/* Clear Action Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href={waLink(t.waIntro)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-maroon-dark shadow-elevated transition-all duration-300 hover:bg-brass-soft hover:scale-[1.02] active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4 text-forest" />
              {t.orderWa}
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/45 bg-white/10 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-all duration-300 hover:border-brass-light hover:bg-white/20 active:scale-[0.98]"
            >
              {t.exploreMenu} ↓
            </a>
            <a
              href={business.phoneHref}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold tracking-[0.08em] text-brass-light transition hover:text-white"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {t.callNow}
            </a>
          </motion.div>

          {/* Refined Transparent Metric Row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="mt-14 flex flex-wrap items-center gap-x-9 gap-y-4 border-t border-white/20 pt-7"
          >
            <div>
              <div className="font-display text-3xl font-semibold text-brass-light">
                {t.statOneVal}
              </div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
                {t.statOneLbl}
              </p>
            </div>
            <div className="hidden h-9 w-px bg-white/20 sm:block" />
            <div>
              <div className="font-display text-3xl font-semibold text-white">
                {t.statTwoVal}
              </div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
                {t.statTwoLbl}
              </p>
            </div>
            <div className="hidden h-9 w-px bg-white/20 sm:block" />
            <div>
              <div className="font-display text-3xl font-semibold text-brass-light">
                {t.statThreeVal}
              </div>
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/80">
                {t.statThreeLbl}
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
