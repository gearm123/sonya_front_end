import type { Locale } from '../i18n/types'
import type { ServiceSlug } from './services'
import type { PhotoName } from './photos'

export interface ClientCard {
  photo: PhotoName
  service: ServiceSlug
  title: string
  text: string
  alt: string
}

/** "Who we help" section on Home. */
export const WHO_WE_HELP: Record<Locale, { label: string; title: string; cards: ClientCard[]; consultAlt: string; ctaAlt: string }> = {
  he: {
    label: 'הלקוחות שלנו',
    title: 'למי אנחנו עוזרים',
    cards: [
      { photo: 'freelancer', service: 'bookkeeping', title: 'עצמאים ופרילנסרים', text: 'הנהלת חשבונות פשוטה, כדי שתעבדו בראש שקט.', alt: 'פרילנסרית עובדת עם מחשב נייד בבית קפה' },
      { photo: 'business', service: 'business-consulting', title: 'עסקים קטנים', text: 'ייעוץ וליווי שוטף שעוזרים לעסק לצמוח.', alt: 'בעל עסק מחייך' },
      { photo: 'family', service: 'tax-refunds', title: 'שכירים ומשפחות', text: 'בדיקת זכאות והחזרי מס, בלי כאב ראש.', alt: 'זוג עובר על מסמכים בבית' },
    ],
    consultAlt: 'פגישת ייעוץ ידידותית ליד שולחן',
    ctaAlt: 'בעל עסק מחייך בחוץ',
  },
  en: {
    label: 'Our clients',
    title: 'Who we help',
    cards: [
      { photo: 'freelancer', service: 'bookkeeping', title: 'Self-employed and freelancers', text: 'Simple bookkeeping so you can work with peace of mind.', alt: 'A freelancer working on a laptop in a café' },
      { photo: 'business', service: 'business-consulting', title: 'Small businesses', text: 'Ongoing advice and support that helps your business grow.', alt: 'A smiling business owner' },
      { photo: 'family', service: 'tax-refunds', title: 'Employees and families', text: 'Checking your eligibility and claiming tax refunds, hassle-free.', alt: 'A couple going over papers at home' },
    ],
    consultAlt: 'A friendly consultation at a table',
    ctaAlt: 'A smiling business owner outdoors',
  },
  ru: {
    label: 'Наши клиенты',
    title: 'Кому мы помогаем',
    cards: [
      { photo: 'freelancer', service: 'bookkeeping', title: 'Самозанятые и фрилансеры', text: 'Простой бухучёт, чтобы вы работали спокойно.', alt: 'Фрилансер с ноутбуком в кафе' },
      { photo: 'business', service: 'business-consulting', title: 'Малый бизнес', text: 'Постоянные консультации и поддержка для роста вашего бизнеса.', alt: 'Улыбающийся владелец бизнеса' },
      { photo: 'family', service: 'tax-refunds', title: 'Наёмные работники и семьи', text: 'Проверим право на возврат налога и оформим его без хлопот.', alt: 'Пара разбирает документы дома' },
    ],
    consultAlt: 'Дружеская консультация за столом',
    ctaAlt: 'Улыбающийся владелец бизнеса на улице',
  },
}

/** "Meet Sonia" section heading on Home. */
export const MEET_SONIA: Record<Locale, { label: string; title: string }> = {
  he: { label: 'נעים להכיר', title: 'נעים להכיר' },
  en: { label: 'Meet Sonia', title: 'Meet Sonia' },
  ru: { label: 'Знакомьтесь: Соня', title: 'Знакомьтесь: Соня' },
}

/** Home trust strip. No license number or years until they are confirmed (siteInfo.confirmed). */
export const TRUST: Record<Locale, { title: string; text: string }[]> = {
  he: [
    { title: 'רואת חשבון מוסמכת', text: 'בהנהלת חשבונות ובמיסוי' },
    { title: 'בעלת תעודת בודקת שכר', text: 'התלושים נבדקים ביסודיות' },
    { title: 'שירות בעברית וברוסית', text: 'בשפה שנוחה לכם' },
    { title: 'שירות ללא ניירת', text: 'מסמכים בוואטסאפ או במייל' },
  ],
  en: [
    { title: 'Certified CPA', text: 'In accounting and tax' },
    { title: 'Payroll auditor certificate', text: 'Payslips checked thoroughly' },
    { title: 'Service in Hebrew and Russian', text: 'In the language you prefer' },
    { title: 'Paperless service', text: 'Documents by WhatsApp or email' },
  ],
  ru: [
    { title: 'Дипломированный бухгалтер', text: 'В бухгалтерии и налогах' },
    { title: 'Удостоверение аудитора по зарплате', text: 'Расчётные листки проверяются тщательно' },
    { title: 'Сервис на иврите и русском', text: 'На удобном вам языке' },
    { title: 'Без бумажной волокиты', text: 'Документы в WhatsApp или по почте' },
  ],
}

export const HERO_ALT: Record<Locale, string> = {
  he: 'בעלת עסק מחייכת בחנות שלה',
  en: 'A smiling small-business owner in her shop',
  ru: 'Улыбающаяся владелица небольшого магазина',
}

/** Service-page sidebar. */
export const SIDEBAR: Record<Locale, { title: string }> = {
  he: { title: 'יש לכם שאלה? דברו עם סוניה' },
  en: { title: 'Have a question? Talk to Sonia' },
  ru: { title: 'Есть вопрос? Поговорите с Соней' },
}

/** About intro, written only from known facts. TODO(real-data): replace with her real bio (siteInfo.bio). */
export const ABOUT_INTRO: Record<Locale, string> = {
  he: 'סוניה בלקינד אטיאס היא רואת חשבון מוסמכת באור עקיבא, בעלת תעודת בודקת שכר ובוגרת קורס דירקטורים, המכהנת כחברת ועד מנהל בעמותות. היא מעניקה שירות בעברית וברוסית, כולל שירות ללא ניירת בוואטסאפ ובמייל. יחס אישי, זמינות גבוהה ושקיפות מלאה בכל שלב.',
  en: 'Sonia Balkind Atias is a licensed CPA in Or Akiva. She holds a payroll auditor certificate, is a graduate of a directors course and serves on the boards of non-profit organizations. She works in Hebrew and Russian, with a paperless service by WhatsApp and email. Personal attention, high availability and full transparency at every step.',
  ru: 'Соня Балкинд-Атиас — лицензированный бухгалтер-аудитор (CPA) в Ор-Акиве. У неё есть удостоверение аудитора по заработной плате, она выпускница курса директоров и входит в правление некоммерческих организаций. Работает на иврите и русском, в том числе без бумажной волокиты — через WhatsApp и электронную почту. Личное внимание, высокая доступность и полная прозрачность на каждом этапе.',
}
