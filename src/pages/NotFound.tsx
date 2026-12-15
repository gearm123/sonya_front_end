import { Link } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

export default function NotFound() {
  const { t, locale } = useLanguage()
  return (
    <main className="mx-auto max-w-3xl p-8">
      <Head>
        <title>{t.notFound.metaTitle}</title>
        <meta name="robots" content="noindex" />
      </Head>
      <h1 className="mb-4 text-3xl font-bold text-navy">{t.notFound.title}</h1>
      <p className="mb-6">{t.notFound.body}</p>
      <Link className="text-gold underline" to={pathFor('home', locale)}>
        {t.notFound.backHome}
      </Link>
    </main>
  )
}
