import { ArrowRight, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { Container, LinkButton, Section, cardCls } from '../components/ui'
import { ServiceIcon, TRUST_ICONS, WHY_ICONS } from '../components/Icons'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { telHref, whatsappHref } from '../components/links'
import { SERVICES } from '../content/services'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

export default function Home() {
  const { t, locale, format } = useLanguage()
  const h = t.home
  const book = pathFor('book-meeting', locale)
  const wa = whatsappHref(t.whatsapp.message)

  return (
    <>
      <Head>
        <title>{h.metaTitle}</title>
        <meta name="description" content={h.metaDescription} />
      </Head>

      {/* Hero */}
      <section className="bg-offwhite py-14 md:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <h1 className="text-3xl font-bold leading-tight text-navy md:text-5xl">{h.hero.title}</h1>
            <span className="mt-5 block h-0.5 w-14 bg-gold" aria-hidden="true" />
            <p className="mt-5 max-w-xl text-lg text-ink/80">{h.hero.subtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton to={book} variant="gold">{h.hero.book}</LinkButton>
              <LinkButton href={telHref(siteInfo.phones.mobile)} variant="outline">
                <Phone size={18} aria-hidden="true" /> {h.hero.call}
              </LinkButton>
              <LinkButton href={wa} external variant="outline">
                <WhatsAppIcon size={18} /> {h.hero.whatsapp}
              </LinkButton>
            </div>
          </div>
          {/* TODO(real-data): replace with her photo */}
          <div
            role="img"
            aria-label={h.hero.portraitAlt}
            className="mx-auto flex aspect-[4/5] w-full max-w-xs items-center justify-center rounded-2xl bg-navy shadow-xl ring-1 ring-gold/40"
          >
            <span className="text-7xl font-bold tracking-wide text-gold" dir="ltr">{h.hero.initials}</span>
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section className="border-y border-navy/10 bg-white py-8" aria-label={h.trust.aria}>
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {h.trust.items.map((item, i) => {
              const Icon = TRUST_ICONS[i]
              const params = { license: siteInfo.cpaLicenseNumber, years: siteInfo.yearsExperience }
              return (
                <li key={i} className="flex items-start gap-3">
                  <Icon className="mt-0.5 shrink-0 text-gold" size={28} aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">{format(item.title, params)}</p>
                    <p className="text-sm text-ink/70">{format(item.text, params)}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      {/* Services */}
      <Section title={h.services.title} subtitle={h.services.subtitle} tone="offwhite">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc) => {
            const { title, short } = svc.text[locale]
            return (
              <li key={svc.slug}>
                <Link to={pathFor(`service-${svc.slug}`, locale)} className={`${cardCls} block h-full`}>
                  <ServiceIcon name={svc.icon} className="mb-4 text-gold" />
                  <h3 className="mb-2 text-lg font-bold text-navy">{title}</h3>
                  <p className="text-sm text-ink/80">{short}</p>
                </Link>
              </li>
            )
          })}
        </ul>
        <div className="mt-8">
          <LinkButton to={pathFor('services', locale)} variant="outline">
            {h.services.all} <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
          </LinkButton>
        </div>
      </Section>

      {/* Why */}
      <Section title={h.why.title}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {h.why.items.map((item, i) => {
            const Icon = WHY_ICONS[i]
            return (
              <li key={i} className={cardCls}>
                <Icon className="mb-4 text-gold" aria-hidden="true" />
                <h3 className="mb-2 font-bold text-navy">{item.title}</h3>
                <p className="text-sm text-ink/80">{item.text}</p>
              </li>
            )
          })}
        </ul>
      </Section>

      {/* How it works */}
      <Section title={h.how.title} tone="offwhite">
        <ol className="grid gap-5 md:grid-cols-3">
          {h.how.steps.map((step, i) => (
            <li key={i} className={cardCls}>
              <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-navy font-bold text-gold">
                {i + 1}
              </span>
              <h3 className="mb-2 text-lg font-bold text-navy">{step.title}</h3>
              <p className="text-sm text-ink/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Areas */}
      <Section title={h.areas.title} subtitle={h.areas.subtitle}>
        <ul className="flex flex-wrap gap-3">
          {h.areas.list.map((area) => (
            <li key={area} className="rounded-full border border-navy/15 bg-offwhite px-4 py-2 text-navy">
              {area}
            </li>
          ))}
        </ul>
      </Section>

      {/* Closing CTA */}
      <section className="border-t-4 border-gold bg-navy py-16 text-center text-offwhite">
        <Container>
          <h2 className="text-2xl font-bold md:text-3xl">{h.cta.title}</h2>
          <p className="mx-auto mt-3 max-w-xl text-offwhite/80">{h.cta.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <LinkButton to={book} variant="gold">{h.cta.book}</LinkButton>
            <LinkButton href={wa} external variant="outlineLight">
              <WhatsAppIcon size={18} /> {h.cta.whatsapp}
            </LinkButton>
          </div>
        </Container>
      </section>
    </>
  )
}
