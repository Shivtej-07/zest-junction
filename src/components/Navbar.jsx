import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { ArrowUpRight, CloseIcon, MenuBarsIcon } from './Icons.jsx'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-copper/20 bg-obsidian/90 backdrop-blur-xl shadow-lg shadow-black/40'
          : 'border-b border-transparent bg-gradient-to-b from-obsidian/85 via-obsidian/45 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-copper/40 bg-obsidian/50 font-display text-lg font-medium text-copper transition-transform duration-300 group-hover:scale-105 group-hover:border-copper">
            ZJ
          </div>
          <div className="leading-tight">
            <span className="block font-display text-xl font-semibold tracking-[0.08em] text-cream transition-colors group-hover:text-amber">
              ZEST JUNCTION
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-copper/90">
              {business.districtShort}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-xs font-medium uppercase tracking-[0.18em] text-cream/80 transition-colors hover:text-amber after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-copper after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Language Switch */}
          <div className="relative flex rounded-full border border-copper/35 bg-onyx/80 p-1 text-[11px] font-semibold">
            {['en', 'cz'].map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`relative z-10 rounded-full px-3 py-1 uppercase tracking-wider transition-colors ${
                  lang === l ? 'text-obsidian' : 'text-cream/75 hover:text-cream'
                }`}
              >
                {lang === l && (
                  <motion.span
                    layoutId="lang-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full bg-copper"
                  />
                )}
                {l}
              </button>
            ))}
          </div>

          <a
            href={business.orderUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-copper/50 bg-copper/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-amber transition hover:bg-copper hover:text-obsidian sm:inline-flex"
          >
            {t.orderOnline}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-copper/30 bg-onyx/80 text-cream md:hidden"
            aria-label="Toggle navigation menu"
          >
            {open ? <CloseIcon /> : <MenuBarsIcon />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="h-[1px] origin-left bg-copper/75"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28 }}
            className="overflow-hidden border-b border-copper/20 bg-obsidian/98 backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {t.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium uppercase tracking-[0.16em] text-cream/85 transition hover:bg-copper/10 hover:text-amber"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={business.orderUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="btn-copper mt-3 w-full"
              >
                {t.orderOnline}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
