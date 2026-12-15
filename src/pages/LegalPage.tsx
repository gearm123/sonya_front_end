import { Head } from 'vite-react-ssg'
import PageHeader from '../components/PageHeader'
import { telHref } from '../components/links'
import { Container } from '../components/ui'
import { ACCESSIBILITY_STATEMENT_DATE, PAGES, type LegalSection } from '../content/pages'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'

export default function LegalPage({ kind }: { kind: 'accessibility' | 'privacy' }) {
  const { t, locale, format } = useLanguage()
  const page = PAGES[locale][kind]
  const sections: LegalSection[] = page.sections
  const a = 'text-navy underline'

  return (
    <>
      <Head>
        <title>{page.metaTitle}</title>
        <meta name="description" content={page.metaDescription} />
      </Head>
      <PageHeader
        h1={page.h1}
        intro={
          kind === 'accessibility'
            ? // TODO(real-data): set the real statement date (ACCESSIBILITY_STATEMENT_DATE)
              format(PAGES[locale].accessibility.updated, { date: ACCESSIBILITY_STATEMENT_DATE })
            : undefined
        }
      />
      <section className="bg-white py-12">
        <Container className="max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="mb-3 text-xl font-bold text-navy">{s.title}</h2>
              {s.paragraphs?.map((para) => <p key={para} className="mb-3 text-ink/80">{para}</p>)}
              {s.bullets && (
                <ul className="list-disc space-y-1 ps-6 text-ink/80">
                  {s.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              )}
            </div>
          ))}
          <div>
            <h2 className="mb-3 text-xl font-bold text-navy">
              {kind === 'accessibility' ? PAGES[locale].accessibility.coordinatorTitle : t.footer.contactTitle}
            </h2>
            {/* TODO(real-data): confirm the accessibility coordinator */}
            <ul className="space-y-1 text-ink/80">
              {kind === 'accessibility' && <li>{PAGES[locale].accessibility.coordinatorName}</li>}
              <li>{t.footer.office}: <a dir="ltr" className={a} href={telHref(siteInfo.phones.office)}>{siteInfo.phones.office}</a></li>
              <li>{t.footer.email}: <a className={a} href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></li>
              {kind === 'privacy' && <li>{t.footer.address}: {siteInfo.address[locale]}</li>}
            </ul>
          </div>
        </Container>
      </section>
    </>
  )
}
