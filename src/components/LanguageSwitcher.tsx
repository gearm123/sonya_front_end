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
          className={`cursor-pointer rounded border border-navy px-3 py-1 max-lg:min-h-11 max-lg:min-w-11 text-sm font-medium transition duration-150 ease-out active:scale-95 motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
            locale === option.code
              ? 'bg-navy text-white hover:bg-[#011a3d] active:bg-[#00112a]'
              : 'bg-white text-navy hover:bg-navy/10 active:bg-navy/20'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
