import { Check, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import ServiceCard from '../components/ServiceCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { whatsappHref } from '../components/links'
import { Container, LinkButton, Section, cardCls } from '../components/ui'
import { SERVICES, type ServiceSlug } from '../content/services'
import { PAPERLESS } from '../content/paperless'
import { SERVICE_CONTENT } from '../content/services/index'
import { useLanguage } from '../context/LanguageContext'
import { SERVICE_PHOTO } from '../content/innerPhotos'
import Photo from '../components/Photo'
import { pathFor } from '../routes'

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <Check className="mt-0.5 shrink-0 text-gold" size={20} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const { t, locale } = useLanguage()
  const index = SERVICES.findIndex((s) => s.slug === slug)
  const service = SERVICES[index]
  const content = SERVICE_CONTENT[slug][locale]
  const sp = t.servicePage
  const related = [1, 2, 3].map((n) => SERVICES[(index + n) % SERVICES.length])

  return (
    <>
      <Seo title={content.metaTitle} description={content.metaDescription}
        crumbs={[{ routeId: 'services' }, { routeId: `service-${slug}`, name: service.text[locale].title }]}
        faqs={content.faqs}
        service={{ name: service.text[locale].title, description: service.text[locale].short, type: service.text[locale].title }}
      />

      <section className="bg-offwhite py-10 md:py-14">
        <Container>
          <nav aria-label={sp.breadcrumbAria} className="mb-6 text-sm text-ink/70">
            <ol className="flex flex-wrap items-center gap-1">
              <li><Link className="hover:text-gold-dark" to={pathFor('home', locale)}>{t.nav.home}</Link></li>
              <ChevronRight size={14} className="rtl:-scale-x-100" aria-hidden="true" />
              <li><Link className="hover:text-gold-dark" to={pathFor('services', locale)}>{t.nav.services}</Link></li>
              <ChevronRight size={14} className="rtl:-scale-x-100" aria-hidden="true" />
              <li aria-current="page" className="font-medium text-navy">{service.text[locale].title}</li>
            </ol>
          </nav>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-navy md:text-4xl">{content.h1}</h1>
          <span className="mt-5 block h-0.5 w-14 bg-gold" aria-hidden="true" />
          <p className="mt-5 max-w-3xl text-lg text-ink/80">{content.intro}</p>
          <div className="mt-8 rounded-3xl shadow-[0_8px_30px_rgba(1,35,80,0.10)]">
            <Photo
              name={`${SERVICE_PHOTO[slug].name}-wide`}
              mobile={SERVICE_PHOTO[slug].name}
              alt={SERVICE_PHOTO[slug].alt[locale]}
              sizes="(min-width: 1200px) 1152px, 100vw"
              priority
              className="aspect-[16/9] w-full rounded-3xl object-cover md:aspect-[21/9]"
            />
          </div>
          <div className="mt-8 hidden flex-wrap gap-3 md:flex">
            <LinkButton to={pathFor('book-meeting', locale)} variant="gold">{t.nav.bookMeeting}</LinkButton>
            <LinkButton href={whatsappHref(t.whatsapp.message)} external variant="outline">
              <WhatsAppIcon size={18} /> {t.home.hero.whatsapp}
            </LinkButton>
          </div>
        </Container>
      </section>

      {service.slug === 'bookkeeping' && (
        <Section title={PAPERLESS[locale].bookkeepingTitle}>
          <p className="mb-6 max-w-3xl text-lg text-ink/80">{PAPERLESS[locale].message}</p>
          <CheckList items={PAPERLESS[locale].bullets} />
        </Section>
      )}

      <Section title={sp.why}>
        <p className="max-w-3xl text-lg text-ink/80">{content.whyMatters}</p>
      </Section>

      <Section title={sp.whoFor} tone="offwhite">
        <CheckList items={content.whoFor} />
      </Section>

      <Section title={sp.included}>
        <CheckList items={content.included} />
      </Section>

      <Section title={sp.how} tone="offwhite">
        <ol className="grid gap-5 md:grid-cols-3">
          {content.steps.map((step, i) => (
            <li key={step.title} className={cardCls}>
              <span className="mb-4 flex size-10 items-center justify-center rounded-full bg-navy font-bold text-gold">
                {i + 1}
              </span>
              <h3 className="mb-2 text-lg font-bold text-navy">{step.title}</h3>
              <p className="text-sm text-ink/80">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title={sp.faq}>
        <FaqAccordion faqs={content.faqs} />
      </Section>

      <Section title={sp.related} tone="offwhite">
        <ul className="grid gap-5 md:grid-cols-3">
          {related.map((svc) => (
            <li key={svc.slug}><ServiceCard service={svc} /></li>
          ))}
        </ul>
      </Section>

      <CtaBand />
    </>
  )
}
