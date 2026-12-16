import { Container, LinkButton, Pill } from './ui'
import WhatsAppIcon from './WhatsAppIcon'
import { whatsappHref } from './links'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

/** Closing call-to-action band, shared by Home and the service pages. */
export default function CtaBand({ label }: { label?: string }) {
  const { t, locale } = useLanguage()
  const c = t.home.cta
  return (
    <section className="py-12 md:py-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-navy to-[#000d24] px-6 py-12 text-center text-offwhite md:px-12 md:py-16">
          {/* Decorative swoosh echoing the logo. */}
          <svg viewBox="0 0 400 200" aria-hidden="true" className="pointer-events-none absolute -bottom-2 -end-6 -z-10 w-64 text-gold opacity-40 md:w-96 rtl:-scale-x-100">
            <path d="M0 190C120 196 250 130 400 8C280 150 140 214 0 190Z" fill="currentColor" />
            <path d="M262 182v-34h22v34zM298 182v-58h22v58zM334 182v-86h22v86z" fill="currentColor" opacity="0.45" />
          </svg>
          {label && <div><Pill onNavy>{label}</Pill></div>}
          <h2 className="text-2xl font-bold md:text-3xl">{c.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-offwhite/80">{c.text}</p>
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
