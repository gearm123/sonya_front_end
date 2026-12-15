import { LOCALE_OPTIONS } from '../i18n/locales'
import { useLanguage } from '../context/LanguageContext'

/** Minimal temporary switcher. Same API/structure as ProperTLV's LanguageToggle. */
export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage()

  return (
    <div className="inline-flex gap-1" dir="ltr" role="group" aria-label={t.lang.groupAria}>
      {LOCALE_OPTIONS.map((option) => (
        <button
          key={option.code}
          type="button"
          onClick={() => setLocale(option.code)}
          aria-label={`${option.label} – ${t.lang[option.ariaKey]}`}
          aria-pressed={locale === option.code}
          className={`rounded px-3 py-1 text-sm font-medium ${
            locale === option.code ? 'bg-navy text-offwhite' : 'bg-white text-navy'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
