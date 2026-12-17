import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import PageHeader from '../components/PageHeader'
import Photo from '../components/Photo'
import { AREA_PHOTO } from '../content/innerPhotos'
import ServiceCard from '../components/ServiceCard'
import { Section } from '../components/ui'
import { AREAS, type AreaSlug } from '../content/areas'
import { SERVICES } from '../content/services'
import { useLanguage } from '../context/LanguageContext'

export default function AreaPage({ slug }: { slug: AreaSlug }) {
  const { t, locale, format } = useLanguage()
  const area = AREAS.find((a) => a.slug === slug)!
  const c = area.content[locale]
  const place = area.in[locale]
  const areaPhoto = AREA_PHOTO[slug === 'accountant-caesarea' ? 'sea' : 'street']

  return (
    <>
      <Seo title={c.metaTitle} description={c.metaDescription} crumbs={[{ routeId: `area-${slug}`, name: c.h1 }]} faqs={c.faqs.map((f) => ({ q: f.q, a: f.a }))} />
      <PageHeader
        h1={c.h1}
        intro={c.intro}
        banner={
          <Photo
            name={`${areaPhoto.name}-wide`}
            mobile={areaPhoto.name}
            alt={areaPhoto.alt[locale]}
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="aspect-[16/9] w-full rounded-3xl object-cover shadow-[0_8px_30px_rgba(1,35,80,0.10)] md:aspect-[21/9]"
          />
        }
      />

      <Section title={format(t.areaPage.servicesTitle, { place })}>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((svc) => (
            <li key={svc.slug}><ServiceCard service={svc} /></li>
          ))}
        </ul>
      </Section>

      <Section title={format(t.areaPage.faqTitle, { place })} tone="offwhite">
        <FaqAccordion faqs={[...c.faqs]} />
      </Section>
      <CtaBand />
    </>
  )
}
