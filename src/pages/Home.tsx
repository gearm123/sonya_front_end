import { ArrowRight, Mail, Phone } from 'lucide-react'
import { Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import ChatIllustration from '../components/ChatIllustration'
import Logo from '../components/Logo'
import SoniaPortrait from '../components/SoniaPortrait'
import IntroVideo from '../components/IntroVideo'
import HeroCards, { PayslipsCard } from '../components/HeroCards'
import Photo from '../components/Photo'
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
import { HERO_ALT, MEET_SONIA, TRUST, WHO_WE_HELP } from '../content/clients'
import { PAPERLESS } from '../content/paperless'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

const previewFaqs = HOME_FAQ_IDS.map((id) => FAQ_GROUPS.flatMap((g) => g.items).find((i) => i.id === id)!)

const HERO_ACCENT = { he: 'בטוחות', en: 'safe hands', ru: 'надёжных руках' } as const

/** Headline with one gold-highlighted phrase and a hand-drawn swoosh underneath. */
function AccentTitle({ title, accent }: { title: string; accent: string }) {
  const i = title.indexOf(accent)
  if (i < 0) return <>{title}</>
  return (
    <>
      {title.slice(0, i)}
      <span className="relative inline-block whitespace-nowrap text-gold-dark">
        {accent}
        <svg aria-hidden="true" viewBox="0 0 120 10" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-1.5 h-2 w-full text-gold md:-bottom-2 md:h-2.5">
          <path d="M2 7 C 30 2, 70 2, 118 5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </span>
      {title.slice(i + accent.length)}
    </>
  )
}

export default function Home() {
  const { t, locale } = useLanguage()
  const h = t.home
  const labels = LABELS[locale]
  const who = WHO_WE_HELP[locale]
  const meet = MEET_SONIA[locale]
  // Stub data must never show publicly: wait for her real photo and a confirmed bio.
  const showMeet = Boolean(siteInfo.sonjaPhoto) && siteInfo.confirmed.bio
  const paperless = PAPERLESS[locale]
  const book = pathFor('book-meeting', locale)
  const wa = whatsappHref(t.whatsapp.message)

  return (
    <>
      <Seo title={h.metaTitle} description={h.metaDescription} />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-white pb-12 pt-6 md:py-20">
        <Container className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr] md:gap-10">
          <div>
            <p className="mb-3 text-sm text-ink/70">{h.hero.eyebrow}</p>
            <h1 className="text-3xl font-bold leading-tight text-navy md:text-5xl">
              <span className="mb-2 block text-base font-medium text-gold-dark">{h.hero.kicker}</span>{' '}
              <AccentTitle title={h.hero.title} accent={HERO_ACCENT[locale]} />
            </h1>
            <p className="mt-3 max-w-xl text-[17px] text-ink/80">{h.hero.subtitle}</p>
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
          <div className="relative mx-auto w-full max-w-md">
            {/* One soft, blurred gold shape behind the photo. */}
            <span aria-hidden="true" className="pointer-events-none absolute -end-10 -top-10 -z-10 size-64 rounded-full bg-gold/30 blur-3xl md:size-80" />
            <Photo
              name="hero-owner"
              mobile="hero-owner-43"
              alt={HERO_ALT[locale]}
              sizes="(min-width: 768px) 448px, 100vw"
              priority
              className="aspect-[4/3] w-full rounded-3xl object-cover shadow-xl md:aspect-[4/5]"
            />
            {/* Her logo badge straddles the bottom edge, on the side away from the person's face. */}
            <div className="absolute -bottom-8 left-3 w-[6.5rem] rounded-[20px] bg-white p-2 shadow-lg ring-1 ring-gold/40 md:-bottom-12 md:left-auto md:right-4 md:w-[8.75rem]">
              <Logo variant="full" className="h-auto w-full" />
            </div>
            <HeroCards />
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section className="border-y border-navy/10 bg-cream py-8 md:py-10" aria-label={h.trust.aria}>
        <Container>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST[locale].map((item, i) => {
              const Icon = TRUST_ICONS[i]
              return (
                <li key={i} className="flex items-start gap-3">
                  <Icon className="mt-0.5 shrink-0 text-gold" size={28} aria-hidden="true" />
                  <div>
                    <p className="font-bold text-navy">{item.title}</p>
                    <p className="text-sm text-ink/70">{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>

      {/* Who we help */}
      <Section label={who.label} title={who.title} tone="white" large>
        <ul className="grid gap-6 md:grid-cols-3 md:gap-8">
          {who.cards.map((card) => (
            <li key={card.photo}>
              <Link to={pathFor(`service-${card.service}` as const, locale)} className="group block h-full overflow-hidden rounded-3xl bg-white shadow-[0_8px_30px_rgba(1,35,80,0.08)] ring-1 ring-navy/5 transition duration-200 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
                <div className="overflow-hidden">
                  <Photo name={card.photo} alt={card.alt} sizes="(min-width: 1200px) 384px, (min-width: 768px) 33vw, 100vw" className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy">{card.title}</h3>
                  <p className="mt-2 text-[17px] text-ink/80">{card.text}</p>
                  <span className="mt-4 flex items-center gap-1.5 text-sm font-medium text-gold-dark">
                    {labels.readMore}
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* Paperless service */}
      <section className="bg-cream py-16 md:py-24">
        <Container className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <ChatIllustration />
          <div className="flex flex-col items-start gap-6">
            <div>
              <Pill>{labels.paperless}</Pill>
              <h2 className="text-3xl font-bold text-navy md:text-[40px] md:leading-tight">{paperless.title}</h2>
              <p className="mt-3 max-w-2xl text-[17px] text-ink/80">{paperless.bandText}</p>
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

      {/* Services */}
      <Section label={labels.services} title={h.services.title} subtitle={h.services.subtitle} tone="white" large>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((svc) => (
            <li key={svc.slug}><ServiceCard service={svc} photo /></li>
          ))}
          <li>
            <Link to={pathFor('services', locale)} className="group flex h-full min-h-32 items-center justify-center gap-2 rounded-3xl bg-navy p-6 text-lg font-bold text-white transition duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
              {h.services.all}
              <ArrowRight size={20} className="text-gold transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-1" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </Section>

      {/* Why */}
      <Section title={h.why.title} tone="navy" large>
        <div className="grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <ul className="flex flex-col gap-10">
            {h.why.items.map((item, i) => (
              <li key={i}>
                <span className="mb-3 block h-[3px] w-11 bg-gold" aria-hidden="true" />
                <h3 className="mb-2 text-lg font-bold text-white">{item.title}</h3>
                <p className="text-[17px] text-white/80">{item.text}</p>
              </li>
            ))}
          </ul>
          <div className="relative mx-auto w-full max-w-md">
            <Photo name="consultation" alt={who.consultAlt} sizes="(min-width: 768px) 440px, 90vw" className="aspect-[4/5] w-full rounded-3xl object-cover shadow-2xl ring-1 ring-gold/40" />
            <PayslipsCard position="-start-3 bottom-8 md:-start-8" />
          </div>
        </div>
      </Section>

      {/* Meet Sonia */}
      {showMeet && (
      <Section title={meet.title} tone="white" large>
        <div className="grid items-center gap-10 md:grid-cols-[1fr_1.6fr] md:gap-14">
          <SoniaPortrait alt={h.hero.portraitAlt} className="mx-auto aspect-[5/3] w-full max-w-xs md:aspect-[4/5]" />
          <div>
            <p className="line-clamp-3 max-w-2xl text-[17px] text-ink/80">{siteInfo.bio[locale]}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {siteInfo.credentials.map((c) => (
                <li key={c.en} className="flex items-center gap-2 rounded-full bg-gold/12 px-3.5 py-1.5 text-sm font-medium text-navy">
                  <Check size={16} className="shrink-0 text-gold" strokeWidth={3} aria-hidden="true" />
                  {c[locale]}
                </li>
              ))}
            </ul>
            <IntroVideo />
            <div className="mt-8">
              <LinkButton to={pathFor('about', locale)} variant="outline">
                {t.nav.about} <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </div>
      </Section>
      )}

      {/* FAQ preview */}
      <Section label={labels.faq} title={FAQ_PAGE[locale].previewTitle} tone="cream" tight large>
        <FaqAccordion faqs={toAccordionFaqs(previewFaqs, locale, t)} />
        <div className="mt-8">
          <LinkButton to={pathFor('faq', locale)} variant="outline">
            {FAQ_PAGE[locale].all} <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
          </LinkButton>
        </div>
      </Section>

      <CtaBand label={labels.cta} photo flush />
    </>
  )
}
