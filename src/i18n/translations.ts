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
