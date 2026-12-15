import { FileText } from 'lucide-react'
import { Head } from 'vite-react-ssg'
import CtaBand from '../components/CtaBand'
import PageHeader from '../components/PageHeader'
import { Section } from '../components/ui'
import { PAGES } from '../content/pages'
import { useLanguage } from '../context/LanguageContext'

interface Certificate {
  id: string
  /** Real scan, e.g. '/certificates/cpa.jpg' in /public. Leave undefined for the placeholder. */
  image?: string
  /** Alt text per language, used when an image is set. */
  alt?: { he: string; en: string; ru: string }
}

// TODO(real-data): replace with her scanned certificates (set image + alt for each).
// Captions come from PAGES[locale].certificates.items, in the same order.
const CERTIFICATES: Certificate[] = [{ id: 'cpa' }, { id: 'license' }, { id: 'education' }]

export default function Certificates() {
  const { locale } = useLanguage()
  const p = PAGES[locale].certificates

  return (
    <>
      <Head>
        <title>{p.metaTitle}</title>
        <meta name="description" content={p.metaDescription} />
      </Head>
      <PageHeader h1={p.h1} intro={p.intro} />
      <Section title={p.h1} tone="white">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, i) => (
            <li key={cert.id}>
              <figure className="rounded-xl border border-navy/10 bg-white p-4 transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                {cert.image ? (
                  <img src={cert.image} alt={cert.alt?.[locale] ?? p.items[i]} loading="lazy" className="aspect-[3/4] w-full rounded-md object-contain" />
                ) : (
                  <div className="flex aspect-[3/4] flex-col items-center justify-center gap-3 rounded-md border-2 border-dashed border-gold/60 bg-offwhite text-center text-ink/60">
                    <FileText size={48} className="text-gold" aria-hidden="true" />
                    <span className="px-4 text-sm">{p.placeholderNote}</span>
                  </div>
                )}
                <figcaption className="mt-3 text-center font-medium text-navy">{p.items[i]}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
      <CtaBand />
    </>
  )
}
