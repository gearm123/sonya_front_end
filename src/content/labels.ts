import type { Locale } from '../i18n/types'

/** Small UI labels for visual styling: the pills above Home headings and the service card link. */
export const LABELS: Record<Locale, { services: string; paperless: string; faq: string; cta: string; readMore: string }> = {
  he: { services: 'שירותים', paperless: 'ללא ניירת', faq: 'שאלות ותשובות', cta: 'בואו נדבר', readMore: 'קראו עוד' },
  en: { services: 'Services', paperless: 'Paperless', faq: 'Q&A', cta: 'Let’s talk', readMore: 'Read more' },
  ru: { services: 'Услуги', paperless: 'Онлайн', faq: 'Вопросы и ответы', cta: 'Свяжитесь с нами', readMore: 'Подробнее' },
}
