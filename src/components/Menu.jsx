import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { dishes } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'

const dot = { v: 'border-green-600 after:bg-green-600', g: 'border-green-600 after:bg-green-600', n: 'border-red-600 after:bg-red-600' }

export default function Menu() {
  const { lang, t } = useLang()
  const [cat, setCat] = useState(0)
  return (
    <section id="menu" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal>
        <p className="eyebrow">{t.menuEyebrow}</p>
        <h2 className="h2">{t.menuH}</h2>
        <p className="mt-3 max-w-xl text-ink/60">{t.menuSub}</p>
      </Reveal>
      <div className="mt-8 flex flex-wrap gap-2">
        {t.cats.map((c, i) => (
          <button key={c} onClick={() => setCat(i)} className={`rounded-full border px-5 py-2 text-sm font-medium transition ${cat === i ? 'border-chili bg-chili text-white' : 'border-sand bg-white text-ink/70 hover:border-chili'}`}>{c}</button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={cat} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" initial="hidden" animate="show" exit={{ opacity: 0 }} transition={{ staggerChildren: 0.06 }}>
          {dishes[cat].map(([name, type, spice, en, cz]) => (
            <motion.div key={name} variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }} whileHover={{ y: -5 }}
              className="rounded-2xl border border-sand bg-white p-6 shadow-sm">
              <h3 className="flex items-center gap-2 font-display text-xl font-bold">
                <span className={`relative inline-block h-3 w-3 flex-none rounded-sm border-2 after:absolute after:inset-[2px] after:rounded-full ${dot[type]}`} />{name}
              </h3>
              <p className="mt-2 text-sm text-ink/60">{lang === 'cz' ? cz : en}</p>
              {spice > 0 && <p className="mt-3 text-xs tracking-widest text-chili">{'\u25CF'.repeat(spice)}</p>}
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>
      <p className="mt-6 text-sm text-ink/50">{t.menuNote}</p>
    </section>
  )
}
