import { useState } from 'react'
import { motion } from 'framer-motion'
import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { waLink } from '../lib/whatsapp.js'
import { WhatsAppIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Reservation() {
  const { t } = useLang()
  const [form, setForm] = useState({
    name: '',
    orderType: '',
    date: '',
    time: '19:00',
    note: '',
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const activeType = form.orderType || t.orderTypes[0]
  const [nL, typeL, dL, tL, noteL] = t.waFields
  const message = `${t.waIntro}\n${nL}: ${form.name || '-'}\n${typeL}: ${activeType}\n${dL}: ${form.date || '-'}\n${tL}: ${form.time}\n${noteL}: ${form.note || '-'}`

  const inputClass =
    'w-full rounded-xl border border-borderline bg-ivory/60 px-4 py-3.5 text-sm text-ink placeholder:text-taupe/70 outline-none transition focus:border-maroon focus:bg-paper focus:ring-2 focus:ring-maroon/10'

  return (
    <section id="book" className="relative bg-ivory py-24 lg:py-28">
      <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
            {t.bookEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-maroon sm:text-5xl">
            {t.bookTitle}
          </h2>
          <div className="ornament-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-taupe sm:text-base">
            {t.bookSub}
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-borderline bg-paper p-6 shadow-elevated sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-maroon">
                  {nL}
                </label>
                <input
                  className={inputClass}
                  placeholder={t.namePlaceholder}
                  value={form.name}
                  onChange={set('name')}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-maroon">
                  {t.orderTypeLabel}
                </label>
                <select className={inputClass} value={activeType} onChange={set('orderType')}>
                  {t.orderTypes.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-maroon">
                  {t.dateLabel}
                </label>
                <input className={inputClass} type="date" value={form.date} onChange={set('date')} />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-maroon">
                  {t.timeLabel}
                </label>
                <input className={inputClass} type="time" value={form.time} onChange={set('time')} />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-[0.14em] text-maroon">
                  {noteL}
                </label>
                <textarea
                  rows="3"
                  className={inputClass}
                  placeholder={t.notePlaceholder}
                  value={form.note}
                  onChange={set('note')}
                />
              </div>
            </div>

            <motion.a
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              href={waLink(message)}
              target="_blank"
              rel="noreferrer"
              className="btn-veg mt-7 w-full py-4 text-sm"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t.sendWa}
            </motion.a>

            <p className="mt-4 text-center text-xs text-taupe">
              WhatsApp &amp; Phone:{' '}
              <a href={business.phoneHref} className="font-semibold text-maroon hover:underline">
                {business.phoneDisplay}
              </a>{' '}
              · {t.packingInfo}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
