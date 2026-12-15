import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  return (
    <div className="mx-auto max-w-5xl p-8">
      <h1 className="mb-4 text-3xl font-bold text-navy">{t.meta.title}</h1>
      <p>{t.home.placeholder}</p>
    </div>
  )
}
