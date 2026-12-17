import { Check, ChevronRight, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import Logo from '../components/Logo'
import Photo from '../components/Photo'
import ServiceCard from '../components/ServiceCard'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { telHref, whatsappHref } from '../components/links'
import { Container, LinkButton, cardCls } from '../components/ui'
import { SIDEBAR } from '../content/clients'
import { SERVICE_PHOTO } from '../content/innerPhotos'
import { SERVICES, type ServiceSlug } from '../content/services'
import { PAPERLESS } from '../content/paperless'
import { SERVICE_CONTENT } from '../content/services/index'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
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

/** A content block of the main column. */
function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold text-navy md:text-3xl">{title}</h2>
      <span className="mt-3 block h-0.5 w-14 bg-gold" aria-hidden="true" />
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const { t, locale } = useLanguage()
  const index = SERVICES.findIndex((s) => s.slug === slug)
  const service = SERVICES[index]
  const content = SERVICE_CONTENT[slug][locale]
  const sp = t.servicePage
  const related = [1, 2, 3].map((n) => SERVICES[(index + n) % SERVICES.length])
  const others = SERVICES.filter((s) => s.slug !== slug)
  const wa = whatsappHref(t.whatsapp.message)

  return (
    <>
      <Seo title={content.metaTitle} description={content.metaDescription}
        crumbs={[{ routeId: 'services' }, { routeId: `service-${slug}`, name: service.text[locale].title }]}
        faqs={content.faqs}
        service={{ name: service.text[locale].title, description: service.text[locale].short, type: service.text[locale].title }}
      />

      <section className="bg-offwhite py-10 md:py-14">
        <Container className="grid gap-12 lg:grid-cols-[2fr_1fr] lg:gap-14">
          <div className="min-w-0">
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
                sizes="(min-width: 1200px) 760px, (min-width: 1024px) 62vw, 100vw"
                priority
                className="aspect-[16/9] w-full rounded-3xl object-cover md:aspect-[21/9]"
              />
            </div>
            {/* From lg up the sidebar holds these actions. */}
            <div className="mt-8 hidden flex-wrap gap-3 md:flex lg:hidden">
              <LinkButton to={pathFor('book-meeting', locale)} variant="gold">{t.nav.bookMeeting}</LinkButton>
              <LinkButton href={wa} external variant="outline">
                <WhatsAppIcon size={18} /> {t.home.hero.whatsapp}
              </LinkButton>
            </div>

            {service.slug === 'bookkeeping' && (
              <Block title={PAPERLESS[locale].bookkeepingTitle}>
                <p className="mb-6 max-w-3xl text-lg text-ink/80">{PAPERLESS[locale].message}</p>
                <CheckList items={PAPERLESS[locale].bullets} />
              </Block>
            )}

            <Block title={sp.why}>
              <p className="max-w-3xl text-lg text-ink/80">{content.whyMatters}</p>
            </Block>

            <Block title={sp.whoFor}>
              <CheckList items={content.whoFor} />
            </Block>

            <Block title={sp.included}>
              <CheckList items={content.included} />
            </Block>

            <Block title={sp.how}>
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
            </Block>

            <Block title={sp.faq}>
              <FaqAccordion faqs={content.faqs} />
            </Block>

            <Block title={sp.related}>
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {related.map((svc) => (
                  <li key={svc.slug}><ServiceCard service={svc} /></li>
                ))}
              </ul>
            </Block>
          </div>

          {/* Desktop only: below lg the bottom contact bar covers this. */}
          <aside className="hidden lg:block">
            <div className="sticky top-24 flex flex-col gap-5">
              <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-[0_8px_30px_rgba(1,35,80,0.08)]">
                <Logo variant="mark" className="mb-4 h-auto w-28" />
                <p className="text-lg font-bold text-navy">{SIDEBAR[locale].title}</p>
                <div className="mt-5 flex flex-col gap-3 [&>a]:w-full">
                  <LinkButton href={telHref(siteInfo.phones.mobile)} variant="outline">
                    <Phone size={18} aria-hidden="true" /> {t.home.hero.call}
                  </LinkButton>
                  <LinkButton href={wa} external variant="outline">
                    <WhatsAppIcon size={18} /> {t.home.hero.whatsapp}
                  </LinkButton>
                  <LinkButton to={pathFor('book-meeting', locale)} variant="gold">{t.nav.bookMeeting}</LinkButton>
                </div>
                <p className="mt-4 text-center text-sm text-ink/70">{t.footer.languages}</p>
              </div>
              <div className="rounded-3xl border border-navy/10 bg-white p-6">
                <p className="mb-3 font-bold text-navy">{sp.related}</p>
                <ul className="space-y-2 text-sm">
                  {others.map((svc) => (
                    <li key={svc.slug}>
                      <Link className="text-navy hover:text-gold-dark hover:underline" to={pathFor(`service-${svc.slug}` as const, locale)}>
                        {svc.text[locale].title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
