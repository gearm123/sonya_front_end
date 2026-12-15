import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { useLanguage } from '../context/LanguageContext'
import { pathFor } from '../routes'

export default function NotFound() {
  const { t, locale } = useLanguage()
  return (
    <div className="mx-auto max-w-5xl p-8">
      <Seo title={t.notFound.metaTitle} noindex />
      <h1 className="mb-4 text-3xl font-bold text-navy">{t.notFound.title}</h1>
      <p className="mb-6">{t.notFound.body}</p>
      <Link className="text-gold-dark underline" to={pathFor('home', locale)}>
        {t.notFound.backHome}
      </Link>
    </div>
  )
}
