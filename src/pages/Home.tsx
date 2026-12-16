import { ArrowRight, FileText, Mail, Phone } from 'lucide-react'
import ChatIllustration from '../components/ChatIllustration'
import Logo from '../components/Logo'
import HeroCards from '../components/HeroCards'
import Seo from '../components/Seo'
import { Container, LinkButton, Pill, Section } from '../components/ui'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import { toAccordionFaqs } from '../components/faqUtils'
import ServiceCard from '../components/ServiceCard'
import { TRUST_ICONS } from '../components/Icons'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { telHref, whatsappHref } from '../components/links'
import { FAQ_GROUPS, FAQ_PAGE, HOME_FAQ_IDS } from '../content/faq'
import { SERVICES } from '../content/services'
import { LABELS } from '../content/labels'
import { PAPERLESS } from '../content/paperless'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

const previewFaqs = HOME_FAQ_IDS.map((id) => FAQ_GROUPS.flatMap((g) => g.items).find((i) => i.id === id)!)

export default function Home() {
  const { t, locale, format } = useLanguage()
  const h = t.home
  const labels = LABELS[locale]
  const paperless = PAPERLESS[locale]
  const book = pathFor('book-meeting', locale)
  const wa = whatsappHref(t.whatsapp.message)

  return (
    <>
      <Seo title={h.metaTitle} description={h.metaDescription} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-offwhite py-6 md:py-24">
        {/* Faint grid, fading out toward the edges. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgb(1_35_80/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(1_35_80/0.04)_1px,transparent_1px)] bg-size-[40px_40px] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <Container className="grid items-center gap-10 md:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-3 text-sm text-ink/70">{h.hero.eyebrow}</p>
            <h1 className="text-3xl font-bold leading-tight text-navy md:text-5xl">
              <span className="mb-2 block text-base font-medium text-gold-dark">{h.hero.kicker}</span>{' '}
              {h.hero.title}
            </h1>
            <p className="mt-3 max-w-xl text-lg text-ink/80">{h.hero.subtitle}</p>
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
          <div className="relative mx-auto hidden w-full max-w-xs md:block">
            {/* Soft gold and navy glow behind the logo card. */}
            <span aria-hidden="true" className="pointer-events-none absolute -inset-32 -z-10 bg-[radial-gradient(circle_closest-side_at_42%_42%,rgb(195_146_46/0.18),transparent),radial-gradient(circle_closest-side_at_60%_60%,rgb(1_35_80/0.10),transparent)]" />
            <div
              role="img"
              aria-label={h.hero.portraitAlt}
              className="mx-auto hidden md:flex aspect-[4/5] w-full max-w-[10rem] items-center justify-center rounded-2xl sm:max-w-xs bg-white shadow-xl ring-1 ring-gold/40"
            >
              <Logo variant="full" className="h-auto w-[80%]" />
            </div>
            <HeroCards />
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section className="border-y border-navy/10 bg-white py-8 md:py-10" aria-label={h.trust.aria}>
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
      <Section label={labels.services} title={h.services.title} subtitle={h.services.subtitle} tone="offwhite">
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
              <span className="mb-3 block h-[3px] w-11 bg-gold" aria-hidden="true" />
              <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
              <p className="text-white/80">{item.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Paperless service */}
      <section className="bg-white py-16 md:py-24">
        <Container className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <ChatIllustration />
          <div className="flex flex-col items-start gap-6">
            <span className="relative flex size-20 shrink-0 items-center justify-center rounded-2xl bg-offwhite text-navy" aria-hidden="true">
              <FileText size={40} />
              <span className="absolute -bottom-2 -end-2 flex size-9 items-center justify-center rounded-full bg-[#0e7466] text-white ring-4 ring-white">
                <WhatsAppIcon size={18} />
              </span>
            </span>
            <div>
              <Pill>{labels.paperless}</Pill>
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
          </div>
        </Container>
      </section>

      {/* FAQ preview */}
      <Section label={labels.faq} title={FAQ_PAGE[locale].previewTitle} tone="offwhite">
        <FaqAccordion faqs={toAccordionFaqs(previewFaqs, locale, t)} />
        <div className="mt-8">
          <LinkButton to={pathFor('faq', locale)} variant="outline">
            {FAQ_PAGE[locale].all} <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
          </LinkButton>
        </div>
      </Section>

      <CtaBand label={labels.cta} />
    </>
  )
}
