import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import { Container, cardCls } from '../components/ui'
import { GUIDES, GUIDES_UI } from '../content/guides'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

export default function GuidesIndex() {
  const { locale } = useLanguage()
  const ui = GUIDES_UI[locale]
  return (
    <>
      <Seo title={ui.metaTitle} description={ui.metaDescription} crumbs={[{ routeId: 'guides' }]} />
      <PageHeader h1={ui.h1} intro={ui.intro} />
      <section className="bg-white py-12">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((g) => {
              const c = g.content[locale]
              return (
                <li key={g.slug}>
                  <Link to={pathFor(`guide-${g.slug}`, locale)} className={`${cardCls} flex h-full flex-col`}>
                    <h2 className="mb-2 text-lg font-bold text-navy">{c.h1}</h2>
                    <p className="mb-4 flex-1 text-sm text-ink/80">{c.excerpt}</p>
                    <span className="inline-flex items-center gap-1 font-medium text-gold-dark">
                      {ui.readMore} <ArrowRight size={16} className="rtl:-scale-x-100" aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
