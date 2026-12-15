import type { Locale } from '../../i18n/types'
import { exemptVsLicensedDealer } from './exempt-vs-licensed-dealer'
import { taxBenefitsNewImmigrants } from './tax-benefits-new-immigrants'
import { taxRefundForEmployees } from './tax-refund-for-employees'
import type { Guide } from './types'

export type { Guide, GuideContent, GuideSection } from './types'

export const GUIDES = [taxRefundForEmployees, exemptVsLicensedDealer, taxBenefitsNewImmigrants] as const satisfies readonly Guide[]

export type GuideSlug = (typeof GUIDES)[number]['slug']

export const GUIDES_UI: Record<
  Locale,
  {
    metaTitle: string
    metaDescription: string
    h1: string
    intro: string
    readMore: string
    by: string
    updated: string
    toc: string
    relatedTitle: string
    relatedText: string
    disclaimer: string
  }
> = {
  he: {
    metaTitle: 'מדריכים ומידע מקצועי | סוניה בלקינד אטיאס, רואת חשבון',
    metaDescription: 'מדריכים בשפה פשוטה מרואת חשבון: החזר מס לשכירים, עוסק פטור ועוסק מורשה, הטבות מס לעולים חדשים ועוד.',
    h1: 'מדריכים ומידע מקצועי',
    intro: 'מאמרים קצרים בשפה פשוטה על נושאי מס והנהלת חשבונות שמעסיקים שכירים, עצמאים ועולים חדשים.',
    readMore: 'להמשך קריאה',
    by: 'מאת',
    updated: 'עודכן לאחרונה:',
    toc: 'בעמוד זה',
    relatedTitle: 'שירותים קשורים',
    relatedText: 'רוצים עזרה בנושא? אפשר לקרוא על השירות ולקבוע פגישת היכרות.',
    disclaimer: 'מידע כללי, לא ייעוץ מס אישי.',
  },
  en: {
    metaTitle: 'Guides and Professional Information | Sonia Balkind Attias, CPA',
    metaDescription: 'Plain-language guides from an accountant: tax refunds for employees, exempt and authorized dealers, tax benefits for new immigrants and more.',
    h1: 'Guides and professional information',
    intro: 'Short, plain-language articles on tax and bookkeeping topics that concern employees, the self-employed and new immigrants.',
    readMore: 'Read more',
    by: 'By',
    updated: 'Last updated:',
    toc: 'On this page',
    relatedTitle: 'Related services',
    relatedText: 'Want help with this? Read about the service and book an introductory meeting.',
    disclaimer: 'General information, not personal tax advice.',
  },
  ru: {
    metaTitle: 'Руководства и полезная информация | Соня Балкинд Аттиас, бухгалтер-аудитор',
    metaDescription: 'Руководства простым языком от бухгалтера: возврат налога для наёмных работников, осек патур и осек мурша, налоговые льготы для репатриантов и другое.',
    h1: 'Руководства и полезная информация',
    intro: 'Короткие статьи простым языком о налогах и бухгалтерии — для наёмных работников, самозанятых и новых репатриантов.',
    readMore: 'Читать далее',
    by: 'Автор:',
    updated: 'Обновлено:',
    toc: 'На этой странице',
    relatedTitle: 'Связанные услуги',
    relatedText: 'Нужна помощь по этой теме? Узнайте об услуге и запишитесь на встречу-знакомство.',
    disclaimer: 'Общая информация, не персональная налоговая консультация.',
  },
}
