import { business } from '../data/content.js'
import { useLang } from '../lib/lang.jsx'
import { ArrowUpRight, ClockIcon, MapPinIcon, PhoneIcon } from './Icons.jsx'
import Reveal from './Reveal.jsx'

export default function Visit() {
  const { lang, t } = useLang()

  return (
    <section
      id="visit"
      className="relative bg-gradient-to-b from-obsidian to-[#050403] pb-24 pt-10 lg:pb-28"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mb-12 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-copper">
            {t.visitEyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium text-cream sm:text-5xl">
            {t.visitTitle}
          </h2>
          <div className="copper-divider mt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-copper" />
          </div>
        </Reveal>

        <div className="grid gap-7 lg:grid-cols-12">
          {/* Info Panel */}
          <Reveal className="flex flex-col justify-between rounded-[1.75rem] border border-copper/25 bg-onyx p-7 shadow-card sm:p-9 lg:col-span-5">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-copper/30 bg-copper/10 text-amber">
                  <MapPinIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                    {t.addressLabel}
                  </p>
                  <p className="mt-1 text-base font-medium text-cream">{business.address}</p>
                  <p className="mt-1 text-xs text-muted">
                    {t.plusCodeLabel}: <span className="text-cream/75">{business.plusCode}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-copper/30 bg-copper/10 text-amber">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                    {t.hoursLabel}
                  </p>
                  <p className="mt-1 text-base font-medium text-cream">{t.hoursValue}</p>
                  <p className="mt-1 text-xs text-muted">
                    {t.priceTitle}: <span className="text-gold">{business.priceRange}</span>{' '}
                    ({lang === 'cz' ? business.priceNoteCz : business.priceNoteEn})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-copper/30 bg-copper/10 text-amber">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-copper">
                    {t.phoneLabel}
                  </p>
                  <a
                    href={business.phoneHref}
                    className="mt-1 block text-lg font-semibold text-cream transition hover:text-amber"
                  >
                    {business.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">
              <a
                href={business.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-copper flex-1"
              >
                {t.directionsBtn}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href={business.phoneHref} className="btn-outline flex-1">
                <PhoneIcon className="h-4 w-4 text-copper" />
                {t.callBtn}
              </a>
            </div>
          </Reveal>

          {/* Dark-styled Google Maps Embed */}
          <Reveal
            delay={0.12}
            className="relative overflow-hidden rounded-[1.75rem] border border-copper/25 bg-onyx shadow-card lg:col-span-7"
          >
            <iframe
              title="Zest Junction Indian Restaurant Location Map"
              src={business.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 lg:h-full lg:min-h-[400px]"
              style={{ filter: 'grayscale(0.6) invert(0.92) contrast(0.92) hue-rotate(180deg)' }}
            />
            <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-copper/25" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
