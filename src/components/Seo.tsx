import { useLocation } from 'react-router-dom'
import { Head } from 'vite-react-ssg'
import { siteInfo } from '../content/siteInfo'
import { useLanguage } from '../context/LanguageContext'
import { SUPPORTED_LOCALES } from '../i18n/locales'
import type { Locale } from '../i18n/types'
import { matchRouteId, pathFor } from '../routes'

const OG_LOCALES: Record<Locale, string> = { he: 'he_IL', en: 'en_US', ru: 'ru_RU' }

// TODO(real-data): replace public/og-image.png with a branded image (ideally with her photo)
const OG_IMAGE = `${siteInfo.domain}/og-image.png`

const absolute = (path: string) => `${siteInfo.domain}${path}`

/**
 * The single place where page <head> SEO tags are produced. Every page renders it,
 * so title, description, canonical, hreflang, Open Graph and Twitter tags are
 * included in the prerendered HTML.
 */
export default function Seo({
  title,
  description,
  noindex = false,
}: {
  title: string
  description?: string
  noindex?: boolean
}) {
  const { locale, t } = useLanguage()
  const { pathname } = useLocation()
  const desc = description ?? t.meta.description
  const routeId = matchRouteId(pathname, locale)
  const indexable = !noindex && routeId !== null && routeId !== 'notFound'
  const url = routeId ? absolute(pathFor(routeId, locale)) : undefined

  return (
    <Head>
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
    </Head>
  )
}
