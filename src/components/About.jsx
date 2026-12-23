import { motion } from 'framer-motion'
import Reveal from './Reveal.jsx'
import { useLang } from '../lib/lang.jsx'

export default function About() {
  const { t } = useLang()
  return (
    <section id="about" className="bg-sand py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal><p className="eyebrow">{t.aboutEyebrow}</p><h2 className="h2">{t.aboutH}</h2></Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {t.about.map(([title, text], i) => (
            <Reveal key={title} delay={i * 0.1}>
              <motion.div whileHover={{ y: -5 }} className="h-full rounded-2xl bg-cream p-7">
                <span className="font-display text-3xl font-bold text-saffron">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm text-ink/65">{text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
