import type { Locale } from './types'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES } from './locales'

/**
 * Unlike ProperTLV (which reads localStorage), the locale here comes only
 * from the URL: "/" = he, "/en/..." = en, "/ru/..." = ru.
 */
export function getLocaleFromPathname(pathname: string): Locale {
  const first = pathname.split('/').filter(Boolean)[0]
  if (first && first !== DEFAULT_LOCALE && SUPPORTED_LOCALES.includes(first as Locale)) {
    return first as Locale
  }
  return DEFAULT_LOCALE
}

/** Pathname without its language prefix, no leading/trailing slashes. */
export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean)
  if (parts[0] && parts[0] !== DEFAULT_LOCALE && SUPPORTED_LOCALES.includes(parts[0] as Locale)) {
    parts.shift()
  }
  return parts.join('/')
}
