import type { Locale } from '../i18n/types'
import type { GuideSlug } from './guides'
import type { ServiceSlug } from './services'
import type { BannerName } from './photos'

type Alt = Record<Locale, string>

/** Banner photo of each service page (also the thumbnail on the services index). */
export const SERVICE_PHOTO: Record<ServiceSlug, { name: BannerName; alt: Alt }> = {
  bookkeeping: {
    name: 'svc-bookkeeping',
    alt: { he: 'בעל עסק קטן מכין חבילה למשלוח בחנות', en: 'A small business owner preparing a parcel in their shop', ru: 'Владелец малого бизнеса готовит посылку в своём магазине' },
  },
  payroll: {
    name: 'svc-payroll',
    alt: { he: 'צוות קטן עובד יחד סביב מחשב נייד', en: 'A small team working together around a laptop', ru: 'Небольшая команда вместе работает за ноутбуком' },
  },
  'tax-refunds': {
    name: 'svc-tax-refunds',
    alt: { he: 'זוג בבית עובר על מסמכים', en: 'A couple at home going over documents', ru: 'Пара дома разбирает документы' },
  },
  'annual-reports': {
    name: 'svc-annual-reports',
    alt: { he: 'עצמאית מחייכת מול מחשב נייד בבית קפה', en: 'A freelancer smiling at her laptop in a café', ru: 'Фрилансер улыбается за ноутбуком в кафе' },
  },
  'financial-audit': {
    name: 'svc-financial-audit',
    alt: { he: 'קבוצת אנשים מתכנסת במרחב קהילתי', en: 'A group of people gathering in a community space', ru: 'Группа людей собралась в общественном пространстве' },
  },
  'internal-audit': {
    name: 'svc-internal-audit',
    alt: { he: 'צוות בפגישת עבודה ליד חלון', en: 'A team in a working meeting by a window', ru: 'Команда на рабочей встрече у окна' },
  },
  'business-consulting': {
    name: 'svc-business-consulting',
    alt: { he: 'בעלת עסק מתכננת ברשימות בבית קפה', en: 'A business owner planning in her notebook at a café', ru: 'Владелица бизнеса планирует в блокноте в кафе' },
  },
}

export const PAGE_PHOTO = {
  contact: {
    name: 'contact-office' as const,
    alt: { he: 'כניסה מוארת ומזמינה למשרד', en: 'A bright, welcoming office entrance', ru: 'Светлый и уютный вход в офис' } as Alt,
  },
  book: {
    name: 'book-table' as const,
    alt: { he: 'שולחן מוכן לפגישה', en: 'A table set for a meeting', ru: 'Стол, подготовленный для встречи' } as Alt,
  },
}

/** Generic local scenes; the alt text never names a specific place. Caesarea gets the sea, the other areas a street. */
export const AREA_PHOTO: Record<'sea' | 'street', { name: BannerName; alt: Alt }> = {
  sea: {
    name: 'area-sea',
    alt: { he: 'טיילת חוף בשקיעה', en: 'A seaside promenade at sunset', ru: 'Приморская набережная на закате' },
  },
  street: {
    name: 'area-street',
    alt: { he: 'רחוב שקט עם בתים לבנים באור חם', en: 'A quiet street with white houses in warm light', ru: 'Тихая улица с белыми домами в тёплом свете' },
  },
}

/** Cover photos of the guides; they reuse banners already credited in public/photos/CREDITS.md. */
export const GUIDE_PHOTO: Record<GuideSlug, { name: BannerName; alt: Alt }> = {
  'exempt-vs-licensed-dealer': {
    name: 'svc-bookkeeping',
    alt: { he: 'בעל עסק קטן מכין חבילה למשלוח בחנות', en: 'A small business owner preparing a parcel in their shop', ru: 'Владелец малого бизнеса готовит посылку в своём магазине' },
  },
  'tax-benefits-new-immigrants': {
    name: 'area-street',
    alt: { he: 'רחוב שקט עם בתים לבנים באור חם', en: 'A quiet street with white houses in warm light', ru: 'Тихая улица с белыми домами в тёплом свете' },
  },
  'tax-refund-for-employees': {
    name: 'svc-tax-refunds',
    alt: { he: 'זוג בבית עובר על מסמכים', en: 'A couple at home going over documents', ru: 'Пара дома разбирает документы' },
  },
}
