import { AREAS } from '../content/areas'
import { PAGES } from '../content/pages'
import { siteInfo } from '../content/siteInfo'
import type { Locale } from '../i18n/types'
import { pathFor } from '../routes'

type Json = Record<string, unknown>

const BUSINESS_ID = `${siteInfo.domain}/#business`
const PERSON_ID = `${siteInfo.domain}/#sonia`
const WEBSITE_ID = `${siteInfo.domain}/#website`

export const absoluteUrl = (path: string) => `${siteInfo.domain}${path}`

/** "052-7563656" -> "+972-52-756-3656" style, derived from the WhatsApp number. */
const INTL_PHONE = '+972-52-756-3656'
const INTL_FAX = '+972-4-644-5000'

const areaServed = (locale: Locale): Json[] =>
  AREAS.map((a) => ({ '@type': 'City', name: a.name[locale] }))

const cityName: Record<Locale, string> = { he: 'אור עקיבא', en: 'Or Akiva', ru: 'Ор-Акива' }

/** AccountingService + founder Person + WebSite, on every page. */
export function baseNodes(locale: Locale, image: string): Json[] {
  const { openingHours: h } = siteInfo
  return [
    {
      '@type': 'AccountingService',
      '@id': BUSINESS_ID,
      name: siteInfo.name[locale],
      url: absoluteUrl(pathFor('home', locale)),
      image,
      logo: absoluteUrl('/brand/logo-full.png'),
      telephone: INTL_PHONE,
      faxNumber: INTL_FAX,
      email: siteInfo.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: siteInfo.streetAddress[locale],
        addressLocality: cityName[locale],
        addressCountry: 'IL',
      },
      openingHoursSpecification: [
        { '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayOfWeek, opens: h.from, closes: h.to },
      ],
      areaServed: areaServed(locale),
      availableLanguage: ['he', 'ru', 'en'],
      founder: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: siteInfo.person.name[locale],
      jobTitle: siteInfo.person.jobTitle[locale],
      worksFor: { '@id': BUSINESS_ID },
      // CPA, payroll auditor and directors course, named as on the Certificates page.
      hasCredential: PAGES[locale].certificates.items.map((name) => ({ '@type': 'EducationalOccupationalCredential', name })),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: siteInfo.domain,
      name: siteInfo.name[locale],
      inLanguage: locale,
      publisher: { '@id': BUSINESS_ID },
    },
  ]
}

export function breadcrumbNode(items: { name: string; url: string }[]): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function faqNode(faqs: { q: string; a: string }[]): Json {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function serviceNode(
  locale: Locale,
  s: { name: string; description: string; type: string; url: string },
): Json {
  return {
    '@type': 'Service',
    name: s.name,
    description: s.description,
    serviceType: s.type,
    url: s.url,
    provider: { '@id': BUSINESS_ID },
    areaServed: areaServed(locale),
  }
}

export function articleNode(
  locale: Locale,
  a: { headline: string; description: string; dateModified: string; url: string; image: string },
): Json {
  return {
    '@type': 'Article',
    headline: a.headline,
    description: a.description,
    inLanguage: locale,
    url: a.url,
    mainEntityOfPage: a.url,
    image: a.image,
    dateModified: a.dateModified,
    author: { '@id': PERSON_ID },
    publisher: { '@id': BUSINESS_ID },
  }
}
