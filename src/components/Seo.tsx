import { useLocation } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { SUPPORTED_LOCALES } from '../i18n/locales'
import type { Locale } from '../i18n/types'
import { absoluteUrl, baseNodes, articleNode, breadcrumbNode, faqNode, serviceNode } from '../seo/schema'
import { matchRouteId, pathFor, type RouteId } from '../routes'

const OG_LOCALES: Record<Locale, string> = { he: 'he_IL', en: 'en_US', ru: 'ru_RU' }

// TODO(real-data): replace public/og-image.png with a branded image (ideally with her photo)
const OG_IMAGE = `${siteInfo.domain}/og-image.png`

const absolute = (path: string) => `${siteInfo.domain}${path}`

/**
 * The single place where page <head> SEO tags are produced. Every page renders it,
 * so title, description, canonical, hreflang, Open Graph and Twitter tags are
 * included in the prerendered HTML.
 */
export interface Crumb {
  routeId: RouteId
  /** Defaults to the navigation label of the route. */
  name?: string
}

export default function Seo({
  title,
  description,
  noindex = false,
  crumbs,
  faqs,
  service,
  article,
}: {
  title: string
  description?: string
  noindex?: boolean
  /** Breadcrumb trail after Home (the last item is the current page). */
  crumbs?: Crumb[]
  faqs?: { q: string; a: string }[]
  service?: { name: string; description: string; type: string }
  article?: { headline: string; description: string; dateModified: string }
}) {
  const { locale, t } = useLanguage()
  const { pathname } = useLocation()
  const desc = description ?? t.meta.description
  const routeId = matchRouteId(pathname, locale)
  const indexable = !noindex && routeId !== null && routeId !== 'notFound'
  const url = routeId ? absolute(pathFor(routeId, locale)) : undefined

  const defaultName: Partial<Record<RouteId, string>> = {
    about: t.nav.about,
    certificates: t.nav.certificates,
    services: t.nav.services,
    guides: t.nav.guides,
    faq: t.nav.faq,
    contact: t.nav.contact,
    'book-meeting': t.nav.bookMeeting,
    accessibility: t.footer.accessibility,
    privacy: t.footer.privacy,
  }
  const extra: Record<string, unknown>[] = []
  if (crumbs?.length) {
    extra.push(
      breadcrumbNode([
        { name: t.nav.home, url: absoluteUrl(pathFor('home', locale)) },
        ...crumbs.map((c) => ({
          name: c.name ?? defaultName[c.routeId] ?? title,
          url: absoluteUrl(pathFor(c.routeId, locale)),
        })),
      ]),
    )
  }
  if (service && url) extra.push(serviceNode(locale, { ...service, url }))
  if (article && url) extra.push(articleNode(locale, { ...article, url, image: OG_IMAGE }))
  if (faqs?.length) extra.push(faqNode(faqs))
  const jsonLd = indexable ? { '@context': 'https://schema.org', '@graph': [...baseNodes(locale, OG_IMAGE), ...extra] } : null

  return (
    <Head>
      <meta charSet="utf-8" />
      <title>{title}</title>
      <meta name="description" content={desc} />
      <meta name="theme-color" content="#0F2A44" />
      {noindex && <meta name="robots" content="noindex" />}
      {!indexable && routeId === null && <meta name="robots" content="noindex" />}

      {indexable && routeId && <link rel="canonical" href={url} />}
      {indexable &&
        routeId &&
        SUPPORTED_LOCALES.map((l) => (
          <link key={l} rel="alternate" hrefLang={l} href={absolute(pathFor(routeId, l))} />
        ))}
      {indexable && routeId && <link rel="alternate" hrefLang="x-default" href={absolute(pathFor(routeId, 'he'))} />}

      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      {url && <meta property="og:url" content={url} />}
      <meta property="og:site_name" content={siteInfo.name[locale]} />
      <meta property="og:locale" content={OG_LOCALES[locale]} />
      {SUPPORTED_LOCALES.filter((l) => l !== locale).map((l) => (
        <meta key={l} property="og:locale:alternate" content={OG_LOCALES[l]} />
      ))}
      <meta property="og:image" content={OG_IMAGE} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={OG_IMAGE} />
      {jsonLd && <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>}
    </Head>
  )
}
