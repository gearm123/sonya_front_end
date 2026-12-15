import type { Locale } from './types'
import { mergeTranslations } from './mergeTranslations'

const en = {
  meta: {
    title: 'Sonia Balkind Attias, CPA',
    description: 'Accounting and tax services in Or Akiva, Israel.',
  },
  lang: {
    switchToHebrew: 'עברית',
    switchToEnglish: 'English',
    switchToRussian: 'Русский',
    ariaSwitchToHebrew: 'Switch site language to Hebrew',
    ariaSwitchToEnglish: 'Switch site language to English',
    ariaSwitchToRussian: 'Switch site language to Russian',
    groupAria: 'Language selection',
  },
  nav: {
    home: 'Home',
    about: 'About',
    certificates: 'Certificates',
    services: 'Services',
    faq: 'FAQ',
    contact: 'Contact',
    bookMeeting: 'Book a meeting',
    mainAria: 'Main navigation',
    footerAria: 'Quick links',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toggleSubmenu: 'Show submenu',
    callAria: 'Call 052-7563656',
  },
  footer: {
    description: 'Accounting, tax and business advisory in Or Akiva.',
    contactTitle: 'Contact',
    hoursTitle: 'Opening hours',
    hoursValue: 'Sun–Thu, {from}–{to}',
    linksTitle: 'Quick links',
    mobile: 'Mobile',
    office: 'Office',
    fax: 'Fax',
    email: 'Email',
    address: 'Address',
    googleMaps: 'Google Maps',
    waze: 'Waze',
    languages: 'Service in Hebrew and Russian',
    rights: '© {year}',
  },
  whatsapp: {
    aria: 'Chat with us on WhatsApp',
    message: "Hi Sonia, I'd like to hear about your services",
  },
  contactBar: {
    aria: 'Quick contact',
    call: 'Call',
    whatsapp: 'WhatsApp',
    book: 'Book a meeting',
  },
  home: {
    title: 'Home',
    placeholder: 'Placeholder home page. Content coming soon.',
  },
  notFound: {
    metaTitle: 'Page not found',
    title: 'Page not found',
    body: 'The page you are looking for does not exist.',
    backHome: 'Back to the home page',
  },
}

export type TranslationTree = typeof en

const he: TranslationTree = {
  meta: {
    title: 'סוניה בלקינד אטיאס, רואת חשבון',
    description: 'שירותי הנהלת חשבונות ומיסים באור עקיבא.',
  },
  lang: {
    switchToHebrew: 'עברית',
    switchToEnglish: 'English',
    switchToRussian: 'Русский',
    ariaSwitchToHebrew: 'החלפת שפת האתר לעברית',
    ariaSwitchToEnglish: 'החלפת שפת האתר לאנגלית',
    ariaSwitchToRussian: 'החלפת שפת האתר לרוסית',
    groupAria: 'בחירת שפה',
  },
  nav: {
    home: 'דף הבית',
    about: 'אודות',
    certificates: 'תעודות והסמכות',
    services: 'שירותים',
    faq: 'שאלות נפוצות',
    contact: 'צור קשר',
    bookMeeting: 'קביעת פגישה',
    mainAria: 'ניווט ראשי',
    footerAria: 'קישורים מהירים',
    openMenu: 'פתיחת תפריט',
    closeMenu: 'סגירת תפריט',
    toggleSubmenu: 'הצגת תת-תפריט',
    callAria: 'התקשרו 052-7563656',
  },
  footer: {
    description: 'הנהלת חשבונות, מיסים וייעוץ עסקי באור עקיבא.',
    contactTitle: 'יצירת קשר',
    hoursTitle: 'שעות פעילות',
    hoursValue: 'א׳–ה׳, {from}–{to}',
    linksTitle: 'קישורים מהירים',
    mobile: 'נייד',
    office: 'משרד',
    fax: 'פקס',
    email: 'אימייל',
    address: 'כתובת',
    googleMaps: 'Google Maps',
    waze: 'Waze',
    languages: 'שירות בעברית וברוסית',
    rights: '© {year}',
  },
  whatsapp: {
    aria: 'שליחת הודעה בוואטסאפ',
    message: 'שלום סוניה, אשמח לקבל פרטים על השירותים שלך',
  },
  contactBar: {
    aria: 'יצירת קשר מהירה',
    call: 'התקשרות',
    whatsapp: 'וואטסאפ',
    book: 'קביעת פגישה',
  },
  home: {
    title: 'דף הבית',
    placeholder: 'דף בית זמני. התוכן יתווסף בקרוב.',
  },
  notFound: {
    metaTitle: 'הדף לא נמצא',
    title: 'הדף לא נמצא',
    body: 'הדף שחיפשתם אינו קיים.',
    backHome: 'חזרה לדף הבית',
  },
}

const ruPatch = {
  meta: {
    title: 'Соня Балкинд Аттиас, бухгалтер-аудитор (CPA)',
    description: 'Бухгалтерские и налоговые услуги в Ор-Акиве, Израиль.',
  },
  lang: {
    ariaSwitchToHebrew: 'Переключить сайт на иврит',
    ariaSwitchToEnglish: 'Переключить сайт на английский',
    ariaSwitchToRussian: 'Переключить сайт на русский',
    groupAria: 'Выбор языка',
  },
  nav: {
    home: 'Главная',
    about: 'О нас',
    certificates: 'Сертификаты',
    services: 'Услуги',
    faq: 'Вопросы и ответы',
    contact: 'Контакты',
    bookMeeting: 'Записаться на встречу',
    mainAria: 'Основная навигация',
    footerAria: 'Быстрые ссылки',
    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    toggleSubmenu: 'Показать подменю',
    callAria: 'Позвонить 052-7563656',
  },
  footer: {
    description: 'Бухгалтерия, налоги и бизнес-консультации в Ор-Акиве.',
    contactTitle: 'Контакты',
    hoursTitle: 'Часы работы',
    hoursValue: 'Вс–Чт, {from}–{to}',
    linksTitle: 'Быстрые ссылки',
    mobile: 'Мобильный',
    office: 'Офис',
    fax: 'Факс',
    email: 'Эл. почта',
    address: 'Адрес',
    googleMaps: 'Google Maps',
    waze: 'Waze',
    languages: 'Обслуживание на иврите и русском',
    rights: '© {year}',
  },
  whatsapp: {
    aria: 'Написать в WhatsApp',
    message: 'Здравствуйте, Соня! Хотел(а) бы узнать о ваших услугах',
  },
  contactBar: {
    aria: 'Быстрая связь',
    call: 'Позвонить',
    whatsapp: 'WhatsApp',
    book: 'Записаться на встречу',
  },
  home: {
    title: 'Главная',
    placeholder: 'Временная главная страница. Содержимое скоро появится.',
  },
  notFound: {
    metaTitle: 'Страница не найдена',
    title: 'Страница не найдена',
    body: 'Запрошенная страница не существует.',
    backHome: 'Вернуться на главную',
  },
}

const ru = mergeTranslations(en, ruPatch)

export const translations: Record<Locale, TranslationTree> = { en, he, ru }

export function interpolate(
  template: string,
  params?: Record<string, string | number>,
): string {
  if (!params) return template
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    String(params[key] ?? `{${key}}`),
  )
}

export function getDir(locale: Locale): 'ltr' | 'rtl' {
  return locale === 'he' ? 'rtl' : 'ltr'
}
