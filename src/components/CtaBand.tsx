import Photo from './Photo'
import { Container, LinkButton, Pill } from './ui'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappHref } from './links'
import { WHO_WE_HELP } from '../content/clients'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

/** Closing call-to-action band, shared by Home and the service pages. */
export default function CtaBand({ label, photo = false, flush = false }: { label?: string; photo?: boolean; flush?: boolean }) {
  const { t, locale } = useLanguage()
  const c = t.home.cta
  const ctaAlt = WHO_WE_HELP[locale].ctaAlt
  return (
    <section className={flush ? 'bg-white pb-12 md:pb-20' : 'py-12 md:py-20'}>
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-navy to-[#000d24] px-6 py-12 text-center text-offwhite md:px-12 md:py-16">
          {photo && (
            <>
              {/* Background photo under a strong navy overlay, so the text keeps AA contrast. */}
              <Photo name="cta" alt={ctaAlt} sizes="(min-width: 1200px) 1200px, 100vw" className="absolute inset-0 -z-20 size-full object-cover object-[30%_30%]" />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-br from-navy/85 via-navy/80 to-[#000d24]/80" />
            </>
          )}
          {/* Decorative swoosh echoing the logo. */}
          <svg viewBox="0 0 400 200" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -end-6 -z-[5] w-64 text-gold opacity-40 md:w-96 rtl:-scale-x-100">
            <path d="M0 190C120 196 250 130 400 8C280 150 140 214 0 190Z" fill="currentColor" />
            <path d="M262 182v-34h22v34zM298 182v-58h22v58zM334 182v-86h22v86z" fill="currentColor" opacity="0.45" />
          </svg>
          {label && <div><Pill onNavy>{label}</Pill></div>}
          <h2 className="text-2xl font-bold md:text-3xl">{c.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-offwhite/90">{c.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton to={pathFor('book-meeting', locale)} variant="gold">{c.book}</LinkButton>
            <LinkButton href={whatsappHref(t.whatsapp.message)} external variant="outlineLight">
              <WhatsAppIcon size={18} /> {c.whatsapp}
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  )
}
