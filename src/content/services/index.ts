import type { ServiceSlug } from '../services'
import { annualReports } from './annual-reports'
import { bookkeeping } from './bookkeeping'
import { businessConsulting } from './business-consulting'
import { financialAudit } from './financial-audit'
import { internalAudit } from './internal-audit'
import { payroll } from './payroll'
import { taxRefunds } from './tax-refunds'
import type { ServicePageContent } from './types'

export type { ServiceContent, ServiceFaq, ServicePageContent } from './types'

export const SERVICE_CONTENT: Record<ServiceSlug, ServicePageContent> = {
  bookkeeping,
  payroll,
  'tax-refunds': taxRefunds,
  'annual-reports': annualReports,
  'financial-audit': financialAudit,
  'internal-audit': internalAudit,
  'business-consulting': businessConsulting,
}
