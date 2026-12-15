import type { Locale } from './types'

export const SUPPORTED_LOCALES: Locale[] = ['he', 'en', 'ru']

/** Hebrew is served at "/", the others under "/en/" and "/ru/". */
export const DEFAULT_LOCALE: Locale = 'he'

export const LOCALE_OPTIONS = [
  { code: 'he' as const, label: 'HE', ariaKey: 'ariaSwitchToHebrew' as const },
  { code: 'en' as const, label: 'EN', ariaKey: 'ariaSwitchToEnglish' as const },
  { code: 'ru' as const, label: 'RU', ariaKey: 'ariaSwitchToRussian' as const },
]

export const NUMBER_FORMAT_LOCALES: Record<Locale, string> = {
  he: 'he-IL',
  en: 'en-US',
  ru: 'ru-RU',
}
