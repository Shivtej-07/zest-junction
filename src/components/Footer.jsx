import { motion } from 'framer-motion'
import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { WhatsAppIcon } from './Icons.jsx'

export default function Footer() {
  const { lang, t } = useLang()

  return (
    <>
      <footer className="border-t border-brass/30 bg-maroon-dark pb-16 pt-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center md:flex-row md:text-left lg:px-8">
          <div>
            <span className="font-display text-xl font-semibold tracking-[0.04em] text-brass-light sm:text-2xl">
              {lang === 'hi' ? business.hindiName : business.name}
            </span>
            <p className="mt-2 text-xs text-white/75">{t.footerNote}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium uppercase tracking-[0.14em] text-white/85">
            <a href="#menu" className="transition hover:text-brass-light">
              {lang === 'hi' ? 'मेनू' : 'Menu'}
            </a>
            <a href="#reviews" className="transition hover:text-brass-light">
              {lang === 'hi' ? 'रिव्यू' : 'Reviews'}
            </a>
            <a href="#book" className="transition hover:text-brass-light">
              {lang === 'hi' ? 'ऑर्डर' : 'Order'}
            </a>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-brass-light"
            >
              Maps
            </a>
            <a href={business.phoneHref} className="transition hover:text-brass-light">
              {business.phoneRaw}
            </a>
          </div>
        </div>
      </footer>

      {/* Crisp Floating WhatsApp Action Button */}
      <motion.a
        href={waLink(t.waIntro)}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 20 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-elevated transition-colors hover:bg-forest-dark"
        aria-label="Order on WhatsApp"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </motion.a>
    </>
  )
}
