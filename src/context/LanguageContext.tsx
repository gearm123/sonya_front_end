import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { prefetchFonts, preloadFonts } from '../fonts'
import { getLocaleFromPathname } from '../i18n/locale'
import { getDir, interpolate, translations, type TranslationTree } from '../i18n/translations'
import type { Locale, TranslationParams } from '../i18n/types'
import { matchRouteId, pathFor } from '../routes'

type LanguageContextValue = {
  locale: Locale
  dir: 'ltr' | 'rtl'
  isRtl: boolean
  /** Navigates to the same page in another language. */
  setLocale: (locale: Locale) => void
  t: TranslationTree
  format: (template: string, params?: TranslationParams) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  // The URL is the single source of truth for the language.
  const locale = getLocaleFromPathname(pathname)

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return
      // Unknown URLs have no counterpart, so they land on the 404 page.
      const id = matchRouteId(pathname, locale) ?? 'notFound'
      navigate(pathFor(id, next) + (id === 'notFound' ? '' : search + hash))
    },
    [locale, pathname, search, hash, navigate],
  )

  const dir = getDir(locale)
  const isRtl = dir === 'rtl'

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir,
      isRtl,
      setLocale,
      t: translations[locale],
      format: interpolate,
    }),
    [locale, dir, isRtl, setLocale],
  )

  return (
    <LanguageContext.Provider value={value}>
      {/* Rendered into the prerendered HTML as well as updated on the client. */}
      <Head>
        <html lang={locale} dir={dir} />
        {preloadFonts(locale).map((href) => (
          <link key={href} rel="preload" as="font" type="font/woff2" href={href} crossOrigin="anonymous" />
        ))}
        {prefetchFonts(locale).map((href) => (
          <link key={href} rel="prefetch" as="font" type="font/woff2" href={href} crossOrigin="anonymous" />
        ))}
      </Head>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
