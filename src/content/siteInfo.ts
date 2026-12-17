import type { Locale } from '../i18n/types'

type L10n = Record<Locale, string>

export const siteInfo = {
  name: {
    he: 'סוניה בלקינד אטיאס, רואת חשבון',
    en: 'Sonia Balkind Atias, CPA',
    ru: 'Соня Балкинд Атиас, бухгалтер-аудитор (CPA)',
  } satisfies L10n,

  phones: {
    mobile: '052-7563656',
    whatsapp: '972527563656', // same number as mobile, international format
    office: '077-8109899',
    fax: '04-6445000',
  },
  email: 'sonyacpa81@gmail.com',

  address: {
    he: "רח' האילן 22, פארק תעשיה צפוני, אור עקיבא, קומה 1",
    en: "22 Ha'ilan St., Northern Industrial Park, Or Akiva, 1st floor",
    ru: 'ул. ха-Илан 22, Северная промзона, Ор-Акива, 1-й этаж',
  } satisfies L10n,

  streetAddress: {
    he: "רח' האילן 22, פארק תעשיה צפוני",
    en: "22 Ha'ilan St., Northern Industrial Park",
    ru: 'ул. ха-Илан 22, Северная промзона',
  } satisfies L10n,

  person: {
    name: {
      he: 'סוניה בלקינד אטיאס',
      en: 'Sonia Balkind Atias',
      ru: 'Соня Балкинд Атиас',
    } satisfies L10n,
    jobTitle: {
      he: 'רואת חשבון (CPA)',
      en: 'Certified Public Accountant (CPA)',
      ru: 'Бухгалтер-аудитор (CPA)',
    } satisfies L10n,
  },

  domain: 'https://balkind-cpa.net',

  // TODO(real-data): confirm real opening hours
  openingHours: {
    days: 'Sun–Thu',
    dayOfWeek: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
    from: '09:00',
    to: '17:00',
  },

  // TODO(real-data): replace with the real number of years of experience
  yearsExperience: 15,

  // TODO(real-data): replace with the real CPA license number
  cpaLicenseNumber: '00000',

  // TODO(real-data): set to her photo path (e.g. '/sonia.jpg'); the "Meet Sonia" section stays hidden while this is null.
  sonjaPhoto: null as string | null,

  // Flip each to true once the real value is in place. Unconfirmed stub data is never shown publicly.
  confirmed: { bio: false, license: false, years: false },

  // TODO(real-data): replace with the real bio
  bio: {
    he: 'זהו טקסט זמני על סוניה. הוא יוחלף בתיאור האמיתי.',
    en: 'This is placeholder text about Sonia. It will be replaced with the real bio.',
    ru: 'Это временный текст о Соне. Он будет заменён настоящей биографией.',
  } satisfies L10n,

  // TODO(real-data): confirm with the client and the ICPA ethics department before naming any nonprofit
  credentials: [
    {
      he: 'בעלת תעודת בודקת שכר',
      en: 'Holds a payroll auditor certificate',
      ru: 'Имеет удостоверение аудитора по заработной плате',
    },
    { he: 'בוגרת קורס דירקטורים', en: 'Graduate of a directors course', ru: 'Выпускница курса директоров' },
    {
      he: 'מכהנת כחברת ועד מנהל בעמותות',
      en: 'Serves on the executive board of non-profit organizations',
      ru: 'Входит в правление некоммерческих организаций',
    },
  ] satisfies L10n[],

  // TODO(real-data): keep empty until real testimonials are provided; never invent them
  testimonials: [] as { author: string; text: L10n }[],
}
