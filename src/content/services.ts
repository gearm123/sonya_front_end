import type { Locale } from '../i18n/types'

export type ServiceIconName =
  | 'BookOpen'
  | 'Users'
  | 'Receipt'
  | 'FileText'
  | 'ShieldCheck'
  | 'ClipboardCheck'
  | 'Briefcase'

export interface Service {
  /** Used in the URL: /services/:slug (same in all languages). */
  slug: string
  icon: ServiceIconName
  text: Record<Locale, { title: string; short: string }>
}

export const SERVICES = [
  {
    slug: 'bookkeeping',
    icon: 'BookOpen',
    text: {
      he: {
        title: 'הנהלת חשבונות',
        short: 'ניהול ספרים שוטף, התאמות בנק ודיווחים למע״מ ולמס הכנסה, כך שהחשבונות של העסק תמיד מסודרים.',
      },
      en: {
        title: 'Bookkeeping',
        short: 'Day-to-day bookkeeping, bank reconciliations and VAT and income tax reporting, so your business accounts stay in order.',
      },
      ru: {
        title: 'Бухгалтерия',
        short: 'Ведение бухгалтерии, сверка банковских счетов и отчётность по НДС и подоходному налогу — чтобы в делах бизнеса был порядок.',
      },
    },
  },
  {
    slug: 'payroll',
    icon: 'Users',
    text: {
      he: {
        title: 'חשבות שכר ומשכורות',
        short: 'הפקת תלושי שכר, דיווחים לביטוח לאומי ולמס הכנסה וליווי מעסיקים בכל שאלה בנושא עובדים.',
      },
      en: {
        title: 'Payroll',
        short: 'Payslips, National Insurance and income tax reporting, and guidance for employers on any staff-related question.',
      },
      ru: {
        title: 'Расчёт зарплаты',
        short: 'Расчёт зарплаты и расчётные листки, отчётность в Битуах Леуми и налоговое управление, консультации для работодателей.',
      },
    },
  },
  {
    slug: 'tax-refunds',
    icon: 'Receipt',
    text: {
      he: {
        title: 'תיאומי מס והחזרי מס',
        short: 'בדיקת זכאות להחזר מס לשכירים ולעצמאים, הגשת הבקשה וליווי מול רשות המסים.',
      },
      en: {
        title: 'Tax coordination and tax refunds',
        short: 'Checking eligibility for a tax refund for employees and the self-employed, filing the request and dealing with the Tax Authority.',
      },
      ru: {
        title: 'Координация налогов и возврат налогов',
        short: 'Проверка права на возврат налогов для наёмных работников и самозанятых, подача заявления и общение с налоговым управлением.',
      },
    },
  },
  {
    slug: 'annual-reports',
    icon: 'FileText',
    text: {
      he: {
        title: 'דוחות שנתיים והצהרות הון',
        short: 'הכנה והגשה של דוחות שנתיים והצהרות הון לעצמאים, לחברות וליחידים.',
      },
      en: {
        title: 'Annual reports and capital declarations',
        short: 'Preparing and filing annual tax returns and capital declarations for the self-employed, companies and individuals.',
      },
      ru: {
        title: 'Годовые отчёты и декларации о капитале',
        short: 'Подготовка и подача годовых деклараций и декларации о капитале для самозанятых, компаний и частных лиц.',
      },
    },
  },
  {
    slug: 'financial-audit',
    icon: 'ShieldCheck',
    text: {
      he: {
        title: 'ביקורת דוחות כספיים',
        short: 'ביקורת דוחות כספיים של חברות ועמותות, בהתאם לתקני הביקורת המקובלים בישראל.',
      },
      en: {
        title: 'Financial statement audit',
        short: 'Audit of financial statements for companies and non-profits, in line with accepted auditing standards in Israel.',
      },
      ru: {
        title: 'Аудит финансовой отчётности',
        short: 'Аудит финансовой отчётности компаний и некоммерческих организаций в соответствии с принятыми в Израиле стандартами аудита.',
      },
    },
  },
  {
    slug: 'internal-audit',
    icon: 'ClipboardCheck',
    text: {
      he: {
        title: 'ביקורת פנימית',
        short: 'בחינת תהליכים ובקרות פנימיות בארגון, זיהוי חולשות והמלצות מעשיות לשיפור.',
      },
      en: {
        title: 'Internal audit',
        short: 'Reviewing an organization’s processes and internal controls, pointing out weak spots and giving practical recommendations.',
      },
      ru: {
        title: 'Внутренний аудит',
        short: 'Анализ внутренних процессов и контроля в организации, выявление слабых мест и практические рекомендации.',
      },
    },
  },
  {
    slug: 'business-consulting',
    icon: 'Briefcase',
    text: {
      he: {
        title: 'ייעוץ עסקי ושירותים נלווים',
        short: 'ליווי בפתיחת עסק, בחירת מבנה משפטי ומיסויי, תכנון פיננסי ושירותים נלווים לפי הצורך.',
      },
      en: {
        title: 'Business consulting and related services',
        short: 'Help with opening a business, choosing a legal and tax structure, financial planning and related services as needed.',
      },
      ru: {
        title: 'Бизнес-консалтинг и сопутствующие услуги',
        short: 'Помощь в открытии бизнеса, выборе правовой и налоговой формы, финансовое планирование и сопутствующие услуги по необходимости.',
      },
    },
  },
] as const satisfies readonly Service[]

export type ServiceSlug = (typeof SERVICES)[number]['slug']

export type { ServiceFaq } from './services/types'
