import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { CloseIcon, MenuBarsIcon, WhatsAppIcon } from './Icons.jsx'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-borderline bg-paper/95 shadow-sm backdrop-blur-lg'
          : 'border-b border-white/10 bg-[#2b1111]/45 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full border font-display text-lg font-bold transition-colors ${
              scrolled
                ? 'border-maroon/25 bg-maroon text-white'
                : 'border-brass-light/70 bg-white/10 text-brass-light'
            }`}
          >
            {business.monogram}
          </div>
          <div className="leading-tight">
            <span
              className={`block font-display text-lg font-bold tracking-[0.04em] transition-colors sm:text-xl ${
                scrolled ? 'text-maroon' : 'text-white'
              }`}
            >
              {lang === 'hi' ? 'श्री अन्नपूर्णा' : 'Shree Annapurna'}
            </span>
            <span
              className={`block text-[10px] font-medium uppercase tracking-[0.16em] transition-colors ${
                scrolled ? 'text-taupe' : 'text-white/80'
              }`}
            >
              {lang === 'hi' ? '& JOJO बेकरी · चित्रकूट' : '& JOJO Bakery · Chitrakoot'}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`relative py-1 text-xs font-semibold uppercase tracking-[0.14em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-brass after:transition-all after:duration-300 hover:after:w-full ${
                scrolled ? 'text-ink/85 hover:text-maroon' : 'text-white/90 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* EN / हिं Language Switch */}
          <div
            className={`relative flex rounded-full border p-1 text-[11px] font-semibold transition-colors ${
              scrolled
                ? 'border-borderline bg-sand'
                : 'border-white/25 bg-black/25 backdrop-blur-sm'
            }`}
          >
            {[
              { id: 'en', label: 'EN' },
              { id: 'hi', label: 'हिं' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setLang(item.id)}
                className={`relative z-10 rounded-full px-3 py-1 tracking-wide transition-colors ${
                  lang === item.id
                    ? scrolled
                      ? 'text-white'
                      : 'text-maroon-dark'
                    : scrolled
                      ? 'text-taupe hover:text-ink'
                      : 'text-white/85 hover:text-white'
                }`}
              >
                {lang === item.id && (
                  <motion.span
                    layoutId="lang-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className={`absolute inset-0 -z-10 rounded-full ${
                      scrolled ? 'bg-maroon' : 'bg-white'
                    }`}
                  />
                )}
                {item.label}
              </button>
            ))}
          </div>

          <a
            href={waLink(t.waIntro)}
            target="_blank"
            rel="noreferrer"
            className={`hidden items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition sm:inline-flex ${
              scrolled
                ? 'bg-forest text-white hover:bg-forest-dark'
                : 'bg-white text-maroon-dark hover:bg-brass-soft'
            }`}
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            {lang === 'hi' ? 'ऑर्डर करें' : 'WhatsApp'}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden ${
              scrolled
                ? 'border-borderline bg-paper text-ink'
                : 'border-white/30 bg-black/20 text-white'
            }`}
            aria-label="Toggle navigation menu"
          >
            {open ? <CloseIcon /> : <MenuBarsIcon />}
          </button>
        </div>
      </div>

      {/* Subtle Scroll Progress */}
      <motion.div
        style={{ scaleX }}
        className="h-[2px] origin-left bg-gradient-to-r from-maroon via-brass to-forest"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-b border-borderline bg-paper shadow-soft lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-4">
              {t.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-ink transition hover:bg-sand hover:text-maroon"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={waLink(t.waIntro)}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="btn-veg mt-3 w-full"
              >
                <WhatsAppIcon className="h-4 w-4" />
                {t.orderWa}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
