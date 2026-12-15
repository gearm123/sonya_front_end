import { Head } from 'vite-react-ssg'
import CtaBand from '../components/CtaBand'
import FaqAccordion from '../components/FaqAccordion'
import PageHeader from '../components/PageHeader'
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

  return (
    <>
      <Head>
        <title>{c.metaTitle}</title>
        <meta name="description" content={c.metaDescription} />
      </Head>
      <PageHeader h1={c.h1} intro={c.intro} />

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
