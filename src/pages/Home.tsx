import LanguageSwitcher from '../components/LanguageSwitcher'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="mb-4 text-3xl font-bold text-navy">{t.meta.title}</h1>
      <p className="mb-6">{t.home.placeholder}</p>
      <LanguageSwitcher />
    </main>
  )
}
