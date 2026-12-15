// Hashed URLs of the Rubik woff2 files (same files index.css references; the weights in use are 400/500/700).
import cyrillic400 from '../node_modules/@fontsource/rubik/files/rubik-cyrillic-400-normal.woff2?url'
import cyrillic500 from '../node_modules/@fontsource/rubik/files/rubik-cyrillic-500-normal.woff2?url'
import cyrillic700 from '../node_modules/@fontsource/rubik/files/rubik-cyrillic-700-normal.woff2?url'
import hebrew400 from '../node_modules/@fontsource/rubik/files/rubik-hebrew-400-normal.woff2?url'
import hebrew500 from '../node_modules/@fontsource/rubik/files/rubik-hebrew-500-normal.woff2?url'
import hebrew700 from '../node_modules/@fontsource/rubik/files/rubik-hebrew-700-normal.woff2?url'
import latin400 from '../node_modules/@fontsource/rubik/files/rubik-latin-400-normal.woff2?url'
import latin500 from '../node_modules/@fontsource/rubik/files/rubik-latin-500-normal.woff2?url'
import latin700 from '../node_modules/@fontsource/rubik/files/rubik-latin-700-normal.woff2?url'
import type { Locale } from './i18n/types'

const LATIN = [latin400, latin500, latin700]
const SCRIPT: Record<Locale, string[]> = {
  he: [hebrew400, hebrew500, hebrew700],
  en: [],
  ru: [cyrillic400, cyrillic500, cyrillic700],
}

/** Fonts the current language needs right away (always includes Latin: digits, "CPA", phone). */
export const preloadFonts = (locale: Locale) => [...SCRIPT[locale], ...LATIN]

/** The other languages' fonts: fetched at low priority so a language switch never waits on the network. */
export const prefetchFonts = (locale: Locale) =>
  (Object.keys(SCRIPT) as Locale[]).filter((l) => l !== locale).flatMap((l) => SCRIPT[l])
