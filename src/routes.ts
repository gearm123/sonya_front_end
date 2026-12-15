import type { Locale } from './i18n/types'
import { DEFAULT_LOCALE } from './i18n/locales'
import { stripLocalePrefix } from './i18n/locale'
import { AREAS, type AreaSlug } from './content/areas'
import { GUIDES, type GuideSlug } from './content/guides'
import { SERVICES, type ServiceSlug } from './content/services'

export type RouteId =
  | 'guides'
  | `guide-${GuideSlug}`
  | `area-${AreaSlug}`
  | `service-${ServiceSlug}`
  | 'home'
  | 'about'
  | 'certificates'
  | 'services'
  | 'faq'
  | 'contact'
  | 'book-meeting'
  | 'accessibility'
  | 'privacy'
  | 'notFound'

export interface RouteDef {
  id: RouteId
  /** Slug per language, relative to the language root. '' = the language root. */
  slugs: Record<Locale, string>
}

/** Single source of truth for pages. Add a page here and in src/routeComponents. */
export const ROUTE_LIST: RouteDef[] = [
  { id: 'home', slugs: { he: '', en: '', ru: '' } },
  { id: 'about', slugs: { he: 'about', en: 'about', ru: 'about' } },
  { id: 'certificates', slugs: { he: 'certificates', en: 'certificates', ru: 'certificates' } },
  { id: 'services', slugs: { he: 'services', en: 'services', ru: 'services' } },
  { id: 'faq', slugs: { he: 'faq', en: 'faq', ru: 'faq' } },
  { id: 'contact', slugs: { he: 'contact', en: 'contact', ru: 'contact' } },
  { id: 'book-meeting', slugs: { he: 'book-meeting', en: 'book-meeting', ru: 'book-meeting' } },
  { id: 'accessibility', slugs: { he: 'accessibility', en: 'accessibility', ru: 'accessibility' } },
  { id: 'privacy', slugs: { he: 'privacy', en: 'privacy', ru: 'privacy' } },
  ...SERVICES.map((svc) => ({
    id: `service-${svc.slug}` as const,
    slugs: { he: `services/${svc.slug}`, en: `services/${svc.slug}`, ru: `services/${svc.slug}` },
  })),
  { id: 'guides', slugs: { he: 'guides', en: 'guides', ru: 'guides' } },
  ...GUIDES.map((g) => ({
    id: `guide-${g.slug}` as const,
    slugs: { he: `guides/${g.slug}`, en: `guides/${g.slug}`, ru: `guides/${g.slug}` },
  })),
  ...AREAS.map((a) => ({
    id: `area-${a.slug}` as const,
    slugs: { he: a.slug, en: a.slug, ru: a.slug },
  })),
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

/** Pages shown in the footer quick links, in order. */
export const FOOTER_ROUTE_IDS: RouteId[] = [
  'home', 'about', 'certificates', 'services', 'guides', 'faq', 'contact', 'book-meeting',
]
