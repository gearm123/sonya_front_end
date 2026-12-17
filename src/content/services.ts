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
  /** `cardLine`: one short, complete line for the cards. */
  text: Record<Locale, { title: string; short: string; cardLine: string }>
}

export const SERVICES = [
  {
    slug: 'bookkeeping',
    icon: 'BookOpen',
    text: {
      he: {
        title: 'הנהלת חשבונות',
        short: 'ניהול ספרים שוטף, התאמות בנק ודיווחים למע״מ ולמס הכנסה, כך שהחשבונות של העסק תמיד מסודרים.',
        cardLine: 'ספרים מסודרים ודיווחים בזמן',
      },
      en: {
        title: 'Bookkeeping',
        short: 'Day-to-day bookkeeping, bank reconciliations and VAT and income tax reporting, so your business accounts stay in order.',
        cardLine: 'Tidy books and reports filed on time',
      },
      ru: {
        title: 'Бухгалтерия',
        short: 'Ведение бухгалтерии, сверка банковских счетов и отчётность по НДС и подоходному налогу — чтобы в делах бизнеса был порядок.',
        cardLine: 'Порядок в учёте и отчёты вовремя',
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
        cardLine: 'תלושי שכר מדויקים ודיווחים בזמן',
      },
      en: {
        title: 'Payroll',
        short: 'Payslips, National Insurance and income tax reporting, and guidance for employers on any staff-related question.',
        cardLine: 'Accurate payslips and timely reporting',
      },
      ru: {
        title: 'Расчёт зарплаты',
        short: 'Расчёт зарплаты и расчётные листки, отчётность в Битуах Леуми и налоговое управление, консультации для работодателей.',
        cardLine: 'Точные расчётные листки и отчёты в срок',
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
        cardLine: 'בודקים זכאות ומחזירים לכם כסף',
      },
      en: {
        title: 'Tax coordination and tax refunds',
        short: 'Checking eligibility for a tax refund for employees and the self-employed, filing the request and dealing with the Tax Authority.',
        cardLine: 'We check eligibility and claim your refund',
      },
      ru: {
        title: 'Координация налогов и возврат налогов',
        short: 'Проверка права на возврат налогов для наёмных работников и самозанятых, подача заявления и общение с налоговым управлением.',
        cardLine: 'Проверим право и вернём ваши деньги',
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
        cardLine: 'דוחות והצהרות הון בלי כאב ראש',
      },
      en: {
        title: 'Annual reports and capital declarations',
        short: 'Preparing and filing annual tax returns and capital declarations for the self-employed, companies and individuals.',
        cardLine: 'Annual reports and declarations, hassle-free',
      },
      ru: {
        title: 'Годовые отчёты и декларации о капитале',
        short: 'Подготовка и подача годовых деклараций и декларации о капитале для самозанятых, компаний и частных лиц.',
        cardLine: 'Годовые отчёты и декларации без хлопот',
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
        cardLine: 'ביקורת דוחות כספיים לחברות ועמותות',
      },
      en: {
        title: 'Financial statement audit',
        short: 'Audit of financial statements for companies and non-profits, in line with accepted auditing standards in Israel.',
        cardLine: 'Financial audits for companies and non-profits',
      },
      ru: {
        title: 'Аудит финансовой отчётности',
        short: 'Аудит финансовой отчётности компаний и некоммерческих организаций в соответствии с принятыми в Израиле стандартами аудита.',
        cardLine: 'Аудит отчётности компаний и НКО',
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
        cardLine: 'בקרות פנימיות חזקות והמלצות מעשיות',
      },
      en: {
        title: 'Internal audit',
        short: 'Reviewing an organization’s processes and internal controls, pointing out weak spots and giving practical recommendations.',
        cardLine: 'Stronger internal controls, practical advice',
      },
      ru: {
        title: 'Внутренний аудит',
        short: 'Анализ внутренних процессов и контроля в организации, выявление слабых мест и практические рекомендации.',
        cardLine: 'Надёжный внутренний контроль и советы',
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
        cardLine: 'ליווי מהרעיון ועד עסק מצליח',
      },
      en: {
        title: 'Business consulting and related services',
        short: 'Help with opening a business, choosing a legal and tax structure, financial planning and related services as needed.',
        cardLine: 'Guidance from first idea to a thriving business',
      },
      ru: {
        title: 'Бизнес-консалтинг и сопутствующие услуги',
        short: 'Помощь в открытии бизнеса, выборе правовой и налоговой формы, финансовое планирование и сопутствующие услуги по необходимости.',
        cardLine: 'Поддержка от идеи до успешного бизнеса',
      },
    },
  },
] as const satisfies readonly Service[]

export type ServiceSlug = (typeof SERVICES)[number]['slug']

export type { ServiceFaq } from './services/types'
