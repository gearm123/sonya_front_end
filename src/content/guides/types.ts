import type { Locale } from '../../i18n/types'
import type { RouteId } from '../../routes'
import type { ServiceFaq } from '../services/types'

export interface GuideSection {
  h2: string
  paragraphs?: string[]
  /** Checklist / bullet list shown after the paragraphs. */
  bullets?: string[]
  /** Optional closing paragraphs shown after the bullets. */
  after?: string[]
}

export interface GuideContent {
  metaTitle: string
  metaDescription: string
  h1: string
  excerpt: string
  intro: string
  sections: GuideSection[]
  faqs: ServiceFaq[]
}

export interface Guide {
  slug: string
  /** ISO date (YYYY-MM-DD) of the last update. */
  updated: string
  /** Service pages shown in the highlighted "related services" box. */
  related: RouteId[]
  content: Record<Locale, GuideContent>
}
