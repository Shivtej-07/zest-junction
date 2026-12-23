import { motion } from 'framer-motion'
import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { StarIcon, WhatsAppIcon } from './Icons.jsx'

export default function Footer() {
  const { t } = useLang()

  return (
    <>
      <footer className="border-t border-cream/10 bg-[#0d0c0a] pb-16 pt-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-5 text-center md:flex-row md:text-left lg:px-8">
          <div>
            <div className="flex items-center justify-center gap-2.5 md:justify-start">
              <span className="font-display text-2xl font-medium tracking-[0.08em] text-cream">
                ZEST JUNCTION
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-copper/30 px-2.5 py-0.5 text-[11px] font-medium text-gold">
                {business.rating}
                <StarIcon className="h-3 w-3 text-copper" />
              </span>
            </div>
            <p className="mt-2 text-xs text-muted">{t.footerNote}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.16em] text-cream/70">
            <a href="#veg-menu" className="transition hover:text-copper">Menu</a>
            <a href="#reviews" className="transition hover:text-copper">Reviews</a>
            <a href={business.orderUrl} target="_blank" rel="noreferrer" className="transition hover:text-copper">Order Online</a>
            <a href={business.mapsUrl} target="_blank" rel="noreferrer" className="transition hover:text-copper">Maps</a>
            <a href={business.phoneHref} className="transition hover:text-copper">{business.phoneDisplay}</a>
          </div>
        </div>
      </footer>

      {/* Refined minimal floating WhatsApp button matching the simple palette */}
      <motion.a
        href={waLink(t.waIntro)}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 22 }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-copper/50 bg-obsidian/90 px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-cream shadow-card backdrop-blur-md transition-colors hover:bg-copper hover:text-obsidian"
        aria-label="Reserve on WhatsApp"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp</span>
      </motion.a>
    </>
  )
}
