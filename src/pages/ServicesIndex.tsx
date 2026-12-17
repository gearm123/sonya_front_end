import Seo from '../components/Seo'
import CtaBand from '../components/CtaBand'
import ServiceCard from '../components/ServiceCard'
import { Container } from '../components/ui'
import { SERVICES } from '../content/services'
import { useLanguage } from '../context/LanguageContext'

export default function ServicesIndex() {
  const { t } = useLanguage()
  const s = t.servicesIndex
  return (
    <>
      <Seo title={s.metaTitle} description={s.metaDescription} crumbs={[{ routeId: 'services' }]} />
      <section className="bg-offwhite py-12 md:py-16">
        <Container>
          <h1 className="max-w-3xl text-3xl font-bold leading-tight text-navy md:text-4xl">{s.h1}</h1>
          <span className="mt-5 block h-0.5 w-14 bg-gold" aria-hidden="true" />
          <p className="mt-5 max-w-3xl text-lg text-ink/80">{s.intro}</p>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((svc) => (
              <li key={svc.slug}><ServiceCard service={svc} thumb /></li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
