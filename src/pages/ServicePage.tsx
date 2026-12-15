import { Head } from 'vite-react-ssg'
import { SERVICES, type ServiceSlug } from '../content/services'
import { useLanguage } from '../context/LanguageContext'

export default function ServicePage({ slug }: { slug: ServiceSlug }) {
  const { t, locale } = useLanguage()
  const service = SERVICES.find((s) => s.slug === slug)!
  const { title } = service.text[locale]
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 md:px-6">
      <Head>
        <title>{`${title} | ${t.meta.title}`}</title>
      </Head>
      <h1 className="text-3xl font-bold text-navy">{title}</h1>
    </div>
  )
}
