import { Head } from 'vite-react-ssg'
import { useLanguage } from '../context/LanguageContext'
import type { TranslationTree } from '../i18n/translations'

type NavKey = keyof TranslationTree['nav']

export default function PlaceholderPage({ navKey }: { navKey: NavKey }) {
  const { t } = useLanguage()
  const title = t.nav[navKey]
  return (
    <div className="mx-auto max-w-5xl p-8">
      <Head>
        <title>{`${title} | ${t.meta.title}`}</title>
      </Head>
      <h1 className="text-3xl font-bold text-navy">{title}</h1>
    </div>
  )
}
