import { ArrowRight, FileText, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import Logo from '../components/Logo'
import Seo from '../components/Seo'
import { Container, LinkButton, Section, cardCls } from '../components/ui'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import { toAccordionFaqs } from '../components/faqUtils'
import ServiceCard from '../components/ServiceCard'
import { TRUST_ICONS } from '../components/Icons'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { telHref, whatsappHref } from '../components/links'
import { HOME_AREA_ORDER } from '../content/areas'
import { FAQ_GROUPS, FAQ_PAGE, HOME_FAQ_IDS } from '../content/faq'
import { SERVICES } from '../content/services'
import { PAPERLESS } from '../content/paperless'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

const previewFaqs = HOME_FAQ_IDS.map((id) => FAQ_GROUPS.flatMap((g) => g.items).find((i) => i.id === id)!)

export default function Home() {
  const { t, locale, format } = useLanguage()
  const h = t.home
  const paperless = PAPERLESS[locale]
  const book = pathFor('book-meeting', locale)
  const wa = whatsappHref(t.whatsapp.message)

  return (
    <>
      <Seo title={h.metaTitle} description={h.metaDescription} />

      {/* Hero */}
      <section className="bg-offwhite py-6 md:py-20">
        <Container className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-3 text-sm text-ink/70">{h.hero.eyebrow}</p>
            <h1 className="text-3xl font-bold leading-tight text-navy md:text-5xl">
              <span className="mb-2 block text-base font-medium text-gold-dark">{h.hero.kicker}</span>{' '}
              {h.hero.title}
            </h1>
            <span className="mt-5 block h-0.5 w-14 bg-gold" aria-hidden="true" />
            <p className="mt-3 max-w-xl text-lg text-ink/80 md:mt-5">{h.hero.subtitle}</p>
            {/* Below md the fixed bottom contact bar already offers these actions. */}
            <div className="mt-8 hidden gap-3 md:flex md:flex-row md:flex-wrap">
              <LinkButton to={book} variant="gold">{h.hero.book}</LinkButton>
              <LinkButton href={telHref(siteInfo.phones.mobile)} variant="outline">
                <Phone size={18} aria-hidden="true" /> {h.hero.call}
              </LinkButton>
              <LinkButton href={wa} external variant="outline">
                <WhatsAppIcon size={18} /> {h.hero.whatsapp}
              </LinkButton>
            </div>
          </div>
          {/* TODO(real-data): replace with her photo. When it arrives, show it on mobile as a small round avatar (~72px) next to the H1; the card below is desktop-only (hidden below md). */}
          <div
            role="img"
            aria-label={h.hero.portraitAlt}
            className="mx-auto hidden md:flex aspect-[4/5] w-full max-w-[10rem] items-center justify-center rounded-2xl sm:max-w-xs bg-white shadow-xl ring-1 ring-gold/40"
          >
            <Logo variant="mark" className="h-auto w-[60%]" />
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
          {SERVICES.map((svc) => (
            <li key={svc.slug}><ServiceCard service={svc} /></li>
          ))}
        </ul>
        <div className="mt-8">
          <LinkButton to={pathFor('services', locale)} variant="outline">
            {h.services.all} <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
          </LinkButton>
        </div>
      </Section>

      {/* Why */}
      <Section title={h.why.title} tone="navy">
        <ul className="grid gap-10 md:grid-cols-3 md:gap-8">
          {h.why.items.map((item, i) => (
            <li key={i}>
              <span className="mb-4 block h-0.5 w-12 bg-gold" aria-hidden="true" />
              <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
              <p className="text-white/80">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Paperless service */}
      <section className="bg-white py-12 md:py-14">
        <Container className="flex flex-col items-start gap-6 md:flex-row md:gap-8">
          <span className="relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-offwhite text-navy" aria-hidden="true">
            <FileText size={40} />
            <span className="absolute -bottom-2 -end-2 flex size-9 items-center justify-center rounded-full bg-[#0e7466] text-white ring-4 ring-white">
              <WhatsAppIcon size={18} />
            </span>
          </span>
          <div>
            <h2 className="text-2xl font-bold text-navy md:text-3xl">{paperless.title}</h2>
            <p className="mt-3 max-w-2xl text-lg text-ink/80">{paperless.bandText}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <LinkButton href={wa} external variant="gold">
                <WhatsAppIcon size={18} /> {paperless.whatsapp}
              </LinkButton>
              <LinkButton href={`mailto:${siteInfo.email}`} variant="outline">
                <Mail size={18} aria-hidden="true" /> {paperless.email}
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>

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
          {h.areas.list.map((area, i) => {
            const areaSlug = HOME_AREA_ORDER[i]
            const chip = 'rounded-full border border-navy/15 bg-offwhite px-4 py-2 text-navy max-lg:inline-flex max-lg:min-h-11 max-lg:items-center'
            return (
              <li key={area}>
                {areaSlug ? (
                  <Link className={`${chip} block transition hover:border-gold hover:text-gold-dark`} to={pathFor(`area-${areaSlug}`, locale)}>
                    {area}
                  </Link>
                ) : (
                  <span className={`${chip} block`}>{area}</span>
                )}
              </li>
            )
          })}
        </ul>
      </Section>

      {/* FAQ preview */}
      <Section title={FAQ_PAGE[locale].previewTitle} tone="offwhite">
        <FaqAccordion faqs={toAccordionFaqs(previewFaqs, locale, t)} />
        <div className="mt-8">
          <LinkButton to={pathFor('faq', locale)} variant="outline">
            {FAQ_PAGE[locale].all} <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
          </LinkButton>
        </div>
      </Section>

      <CtaBand />
    </>
  )
}
