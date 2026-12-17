import { ArrowRight, BadgeCheck, Check } from 'lucide-react'
import SoniaPortrait from '../components/SoniaPortrait'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import IntroVideo from '../components/IntroVideo'
import { ABOUT_INTRO } from '../content/clients'
import { Container, LinkButton, Section, cardCls } from '../components/ui'
import { PAGES } from '../content/pages'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

export default function About() {
  const { locale, format } = useLanguage()
  const p = PAGES[locale].about

  return (
    <>
      <Seo title={p.metaTitle} description={p.metaDescription} crumbs={[{ routeId: 'about' }]} />
      <PageHeader h1={p.h1} />

      <section className="bg-white py-16">
        <Container className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
          {/* TODO(real-data): replace with her photo */}
          <SoniaPortrait alt={p.portraitAlt} className="mx-auto aspect-[4/5] w-full max-w-xs" />
          <div>
            {/* TODO(real-data): replace this intro with her real bio once confirmed */}
            <p className="mb-10 text-lg text-ink/80">{ABOUT_INTRO[locale]}</p>
            {siteInfo.confirmed.bio && (
              <>
                <h2 className="text-2xl font-bold text-navy">{p.bioTitle}</h2>
                <span className="mt-3 block h-0.5 w-14 bg-gold" aria-hidden="true" />
                <p className="mt-5 text-lg text-ink/80">{siteInfo.bio[locale]}</p>
              </>
            )}
            <IntroVideo />

            <h2 className="text-2xl font-bold text-navy">{p.qualificationsTitle}</h2>
            <span className="mt-3 block h-0.5 w-14 bg-gold" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-lg text-ink/80">
              {siteInfo.credentials.map((c) => (
                <li key={c.en} className="flex items-start gap-3">
                  <Check className="mt-1.5 shrink-0 text-gold" size={18} aria-hidden="true" />
                  {c[locale]}
                </li>
              ))}
            </ul>

            {siteInfo.confirmed.license && (
              <div className="mt-8 flex items-start gap-4 rounded-2xl border border-gold/50 bg-offwhite p-5">
                <BadgeCheck className="shrink-0 text-gold" size={32} aria-hidden="true" />
                <div>
                  <p className="font-bold text-navy">{p.licenseTitle}</p>
                  <p className="text-ink/80">{format(p.licenseText, { license: siteInfo.cpaLicenseNumber })}</p>
                </div>
              </div>
            )}
            <div className="mt-6">
              <LinkButton to={pathFor('certificates', locale)} variant="outline">
                {p.certificatesLink} <ArrowRight size={18} className="rtl:-scale-x-100" aria-hidden="true" />
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>

      <Section title={p.approachTitle} tone="offwhite">
        <ul className="grid gap-5 sm:grid-cols-2">
          {/* TODO(real-data): review and personalize the approach text */}
          {p.approach.map((a) => (
            <li key={a.title} className={cardCls}>
              <h3 className="mb-2 font-bold text-navy">{a.title}</h3>
              <p className="text-sm text-ink/80">{a.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  )
}
