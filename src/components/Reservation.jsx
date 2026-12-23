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
    date: '',
    time: '19:00',
    guests: 2,
    note: '',
  })

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const [nL, dL, tL, gL, noteL] = t.waFields
  const message = `${t.waIntro}\n${nL}: ${form.name || '-'}\n${dL}: ${form.date || '-'}\n${tL}: ${form.time}\n${gL}: ${form.guests}${form.note ? `\n${noteL}: ${form.note}` : ''}`

  const inputClass =
    'w-full rounded-xl border border-copper/25 bg-obsidian/80 px-4 py-3.5 text-sm text-cream placeholder:text-muted/70 outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20'

  return (
    <section id="book" className="relative bg-obsidian py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-cream/10" />
      <div className="hidden" />

      <div className="relative mx-auto max-w-3xl px-5 lg:px-8">
        <Reveal className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-copper">
            {t.bookEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-cream sm:text-5xl">
            {t.bookTitle}
          </h2>
          <div className="copper-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          </div>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {t.bookSub}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-10 rounded-3xl border border-cream/15 bg-onyx/90 p-6 shadow-card sm:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                  {nL}
                </label>
                <input
                  className={inputClass}
                  placeholder={t.namePlaceholder}
                  value={form.name}
                  onChange={set('name')}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                  {t.dateLabel}
                </label>
                <input
                  className={inputClass}
                  type="date"
                  value={form.date}
                  onChange={set('date')}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                  {t.timeLabel}
                </label>
                <input
                  className={inputClass}
                  type="time"
                  value={form.time}
                  onChange={set('time')}
                />
              </div>

              {/* Interactive guest stepper */}
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                  {t.guestsLabel}
                </label>
                <div className="flex items-center justify-between rounded-xl border border-copper/25 bg-obsidian/80 px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, guests: Math.max(1, f.guests - 1) }))}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-copper/35 text-lg text-cream transition hover:bg-copper hover:text-obsidian"
                    aria-label="Decrease guests"
                  >
                    −
                  </button>
                  <span className="font-display text-2xl font-medium text-gold">
                    {form.guests} <span className="text-base text-cream/80">{t.guestWord}</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, guests: Math.min(20, f.guests + 1) }))}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-copper/35 text-lg text-cream transition hover:bg-copper hover:text-obsidian"
                    aria-label="Increase guests"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-copper">
                  {noteL}
                </label>
                <input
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
              className="btn-copper mt-7 w-full py-4 text-sm"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {t.sendWa}
            </motion.a>

            <p className="mt-4 text-center text-xs text-muted">
              WhatsApp &amp; Phone: <a href={business.phoneHref} className="text-amber hover:underline">{business.phoneDisplay}</a> · {t.hoursValue}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
