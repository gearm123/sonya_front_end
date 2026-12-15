import { FAQ_PAGE, type FaqItem } from '../content/faq'
import { SERVICES } from '../content/services'
import type { TranslationTree } from '../i18n/translations'
import type { Locale } from '../i18n/types'
import { pathFor } from '../routes'
import type { AccordionFaq } from './FaqAccordion'

/** Turns FAQ content into accordion items, linking to the related page when set. */
export function toAccordionFaqs(items: FaqItem[], locale: Locale, t: TranslationTree): AccordionFaq[] {
  return items.map((item) => {
    const { q, a } = item.text[locale]
    if (!item.link) return { q, a }
    const service = SERVICES.find((s) => `service-${s.slug}` === item.link)
    const name = service ? service.text[locale].title : t.nav.bookMeeting
    return { q, a, link: { to: pathFor(item.link, locale), label: `${FAQ_PAGE[locale].learnMore} ${name}` } }
  })
}
