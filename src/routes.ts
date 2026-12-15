import type { Locale } from './i18n/types'
import { DEFAULT_LOCALE } from './i18n/locales'
import { stripLocalePrefix } from './i18n/locale'

export type RouteId = 'home' | 'notFound'

export interface RouteDef {
  id: RouteId
  /** Slug per language, relative to the language root. '' = the language root. */
  slugs: Record<Locale, string>
}

/** Single source of truth for pages. Add a page here and in src/routeComponents. */
export const ROUTE_LIST: RouteDef[] = [
  { id: 'home', slugs: { he: '', en: '', ru: '' } },
  { id: 'notFound', slugs: { he: '404', en: '404', ru: '404' } },
]

/** React Router path (no leading slash) of a route in a language. */
export function routePattern(def: RouteDef, locale: Locale): string {
  const slug = def.slugs[locale]
  if (locale === DEFAULT_LOCALE) return slug
  return slug ? `${locale}/${slug}` : locale
}

/** Public URL (with trailing slash) of a route in a language. */
export function pathFor(id: RouteId, locale: Locale): string {
  const def = ROUTE_LIST.find((r) => r.id === id)!
  const pattern = routePattern(def, locale)
  return pattern ? `/${pattern}/` : '/'
}

/** Which route a pathname belongs to, if any (language-agnostic). */
export function matchRouteId(pathname: string, locale: Locale): RouteId | null {
  const rest = stripLocalePrefix(pathname)
  return ROUTE_LIST.find((r) => r.slugs[locale] === rest)?.id ?? null
}
