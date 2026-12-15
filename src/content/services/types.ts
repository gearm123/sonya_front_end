import type { Locale } from '../../i18n/types'

export interface ServiceFaq {
  q: string
  a: string
}

export interface ServiceContent {
  metaTitle: string
  metaDescription: string
  h1: string
  intro: string
  /** Short "Why it matters" paragraph shown under the intro. */
  whyMatters: string
  whoFor: string[]
  included: string[]
  steps: { title: string; text: string }[]
  /** Structured so it can later feed FAQPage structured data. */
  faqs: ServiceFaq[]
}

export type ServicePageContent = Record<Locale, ServiceContent>
