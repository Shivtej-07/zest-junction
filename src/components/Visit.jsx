import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { ArrowUpRight, ClockIcon, MapPinIcon, PhoneIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Visit() {
  const { lang, t } = useLang()

  return (
    <section
      id="visit"
      className="relative border-t border-borderline bg-sand/65 pb-24 pt-20 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-12 text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-forest">
            {t.visitEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold text-maroon sm:text-5xl">
            {t.visitTitle}
          </h2>
          <div className="ornament-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          </div>
        </Reveal>

        <div className="grid gap-7 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between rounded-3xl border border-borderline bg-paper p-7 shadow-card sm:p-9 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-maroon">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
                    {t.addressLabel}
                  </p>
                  <p className="mt-1 text-base font-semibold text-ink">
                    {lang === 'hi' ? business.hindiName : business.name}
                  </p>
                  <p className="mt-0.5 text-sm text-taupe">
                    {lang === 'hi' ? business.hindiLocation : business.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest-soft text-forest">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
                    {t.hoursLabel}
                  </p>
                  <p className="mt-1 text-base font-semibold text-ink">{t.hoursValue}</p>
                  <p className="mt-1 text-xs text-taupe">{t.packingInfo}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brass-soft text-maroon">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-forest">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={business.phoneHref}
                    className="mt-1 block text-lg font-bold text-maroon transition hover:text-forest"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-borderline pt-6">
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-primary flex-1"
              >
                {t.directionsBtn}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={business.phoneHref} className="btn-secondary flex-1">
                <PhoneIcon className="h-4 w-4" />
                {t.callBtn}
              </a>
            </div>
          </Reveal>

          {/* Clean Full-Color Google Map */}
          <Reveal
            delay={0.1}
            className="relative overflow-hidden rounded-3xl border border-borderline bg-paper shadow-card lg:col-span-7"
          >
            <iframe
              title="Shree Annapurna Bhojnalaya & JOJO Bakery Ramghat Chitrakoot Map"
              src={business.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 lg:h-full lg:min-h-[400px]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
