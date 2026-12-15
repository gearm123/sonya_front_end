import { ArrowRight, BadgeCheck } from 'lucide-react'
import { Head } from 'vite-react-ssg'
import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import { Container, LinkButton, Section, cardCls } from '../components/ui'
import { PAGES } from '../content/pages'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

export default function About() {
  const { t, locale, format } = useLanguage()
  const p = PAGES[locale].about

  return (
    <>
      <Head>
        <title>{p.metaTitle}</title>
        <meta name="description" content={p.metaDescription} />
      </Head>
      <PageHeader h1={p.h1} />

      <section className="bg-white py-16">
        <Container className="grid items-start gap-10 md:grid-cols-[1fr_1.6fr]">
          {/* TODO(real-data): replace with her photo */}
          <div
            role="img"
            aria-label={p.portraitAlt}
            className="mx-auto flex aspect-[4/5] w-full max-w-xs items-center justify-center rounded-2xl bg-navy shadow-xl ring-1 ring-gold/40"
          >
            <span className="text-7xl font-bold tracking-wide text-gold" dir="ltr">{t.home.hero.initials}</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy">{p.bioTitle}</h2>
            <span className="mt-3 block h-0.5 w-14 bg-gold" aria-hidden="true" />
            {/* TODO(real-data): the bio text comes from siteInfo.bio (stub) */}
            <p className="mt-5 text-lg text-ink/80">{siteInfo.bio[locale]}</p>

            <div className="mt-8 flex items-start gap-4 rounded-xl border border-gold/50 bg-offwhite p-5">
              <BadgeCheck className="shrink-0 text-gold" size={32} aria-hidden="true" />
              <div>
                <p className="font-bold text-navy">{p.licenseTitle}</p>
                <p className="text-ink/80">{format(p.licenseText, { license: siteInfo.cpaLicenseNumber })}</p>
              </div>
            </div>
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
