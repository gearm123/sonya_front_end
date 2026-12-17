import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import Seo from '../components/Seo'
import { Container, Section } from '../components/ui'
import Photo from '../components/Photo'
import SoniaPortrait from '../components/SoniaPortrait'
import { GUIDE_PHOTO } from '../content/innerPhotos'
import { GUIDES, GUIDES_UI, type GuideSlug } from '../content/guides'
import { SERVICES } from '../content/services'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { NUMBER_FORMAT_LOCALES } from '../i18n/locales'
import { pathFor } from '../routes'

export default function GuidePage({ slug }: { slug: GuideSlug }) {
  const { t, locale } = useLanguage()
  const guide = GUIDES.find((g) => g.slug === slug)!
  const c = guide.content[locale]
  const ui = GUIDES_UI[locale]
  const updated = new Date(guide.updated).toLocaleDateString(NUMBER_FORMAT_LOCALES[locale], {
    dateStyle: 'long',
    timeZone: 'UTC',
  })
  const related = guide.related.flatMap((id) => {
    const svc = SERVICES.find((s) => `service-${s.slug}` === id)
    return svc ? [{ id, svc }] : []
  })

  return (
    <>
      <Seo
        title={c.metaTitle}
        description={c.metaDescription}
        crumbs={[{ routeId: 'guides' }, { routeId: `guide-${slug}`, name: c.h1 }]}
        faqs={c.faqs}
        article={{ headline: c.h1, description: c.metaDescription, dateModified: guide.updated }}
      />

      <section className="bg-offwhite py-10 md:py-14">
        <Container>
          <nav aria-label={t.servicePage.breadcrumbAria} className="mb-6 text-sm text-ink/70">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link className="hover:text-gold-dark" to={pathFor('home', locale)}>{t.nav.home}</Link></li>
              <ChevronRight size={14} className="rtl:-scale-x-100" aria-hidden="true" />
              <li><Link className="hover:text-gold-dark" to={pathFor('guides', locale)}>{t.nav.guides}</Link></li>
              <ChevronRight size={14} className="rtl:-scale-x-100" aria-hidden="true" />
              <li aria-current="page" className="font-medium text-navy">{c.h1}</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-navy md:text-4xl">{c.h1}</h1>
          <span className="mt-5 block h-0.5 w-14 bg-gold" aria-hidden="true" />
          <p className="mt-5 flex items-center gap-3 text-sm text-ink/70">
            <SoniaPortrait className="size-10 shrink-0 !rounded-full !shadow-none" logoClass="w-[78%]" />
            <span>
            {ui.by}{' '}
            <Link className="font-medium text-navy underline hover:text-gold-dark" to={pathFor('about', locale)}>
              {siteInfo.person.name[locale]}, {siteInfo.person.jobTitle[locale]}
            </Link>
            {' · '}
            {ui.updated} <time dateTime={guide.updated}>{updated}</time>
            </span>
          </p>
          <p className="mt-5 max-w-3xl text-lg text-ink/80">{c.intro}</p>
          <div className="mt-8">
            <Photo
              name={`${GUIDE_PHOTO[slug].name}-wide`}
              mobile={GUIDE_PHOTO[slug].name}
              alt={GUIDE_PHOTO[slug].alt[locale]}
              sizes="(min-width: 1200px) 1152px, 100vw"
              priority
              className="aspect-[16/9] w-full rounded-3xl object-cover shadow-[0_8px_30px_rgba(1,35,80,0.10)] md:aspect-[21/9]"
            />
          </div>
        </Container>
      </section>

      <section className="bg-white py-12">
        <Container className="max-w-3xl">
          <nav aria-label={ui.toc} className="mb-10 rounded-2xl border border-navy/10 bg-offwhite p-5">
            <p className="mb-2 font-bold text-navy">{ui.toc}</p>
            <ol className="list-decimal space-y-1 ps-5">
              {c.sections.map((s, i) => (
                <li key={i}><a className="text-navy hover:text-gold-dark hover:underline" href={`#section-${i + 1}`}>{s.h2}</a></li>
              ))}
            </ol>
          </nav>

          <div className="space-y-10">
            {c.sections.map((s, i) => (
              <section key={i} id={`section-${i + 1}`} className="scroll-mt-24">
                <h2 className="mb-3 text-2xl font-bold text-navy">{s.h2}</h2>
                {s.paragraphs?.map((p) => <p key={p} className="mb-3 text-ink/85">{p}</p>)}
                {s.bullets && (
                  <ul className="mb-3 list-disc space-y-1.5 ps-6 text-ink/85 marker:text-gold">
                    {s.bullets.map((b) => <li key={b}>{b}</li>)}
                  </ul>
                )}
                {s.after?.map((p) => <p key={p} className="mb-3 text-ink/85">{p}</p>)}
              </section>
            ))}
          </div>

          <div className="mt-12 rounded-2xl border border-gold/60 bg-offwhite p-6">
            <h2 className="mb-2 text-xl font-bold text-navy">{ui.relatedTitle}</h2>
            <p className="mb-4 text-ink/80">{ui.relatedText}</p>
            <ul className="space-y-2">
              {related.map(({ id, svc }) => (
                <li key={id}>
                  <Link className="font-medium text-navy underline hover:text-gold-dark" to={pathFor(id, locale)}>
                    {svc.text[locale].title}
                  </Link>
                  <span className="text-ink/70"> — {svc.text[locale].short}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-6 text-sm text-ink/70">{ui.disclaimer}</p>
        </Container>
      </section>

      <Section title={t.servicePage.faq} tone="offwhite">
        <FaqAccordion faqs={c.faqs} />
      </Section>
      <CtaBand />
    </>
  )
}
