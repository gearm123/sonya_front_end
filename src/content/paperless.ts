import type { Locale } from '../i18n/types'

export const PAPERLESS: Record<
  Locale,
  { title: string; message: string; bandText: string; whatsapp: string; email: string; bookkeepingTitle: string; bullets: string[] }
> = {
  he: {
    title: 'שירות ללא ניירת',
    message: 'שירות ללא ניירת: שולחים את המסמכים בוואטסאפ או במייל, ואנחנו מטפלים בכל השאר. בלי לאסוף ניירות ובלי להגיע למשרד כדי למסור אותם.',
    bandText: 'שולחים את המסמכים בוואטסאפ או במייל, ואנחנו מטפלים בכל השאר. בלי לאסוף ניירות ובלי להגיע למשרד כדי למסור אותם.',
    whatsapp: 'שליחה בוואטסאפ',
    email: 'שליחה במייל',
    bookkeepingTitle: 'הנהלת חשבונות בלי ניירת',
    bullets: ['שולחים את המסמכים בוואטסאפ', 'או שולחים אותם במייל', 'אין צורך להגיע למשרד'],
  },
  en: {
    title: 'Paperless service',
    message: 'Paperless service: send us your documents by WhatsApp or email and we take care of the rest. No piles of paper to collect and no trips to the office to hand them in.',
    bandText: 'Send us your documents by WhatsApp or email and we take care of the rest. No piles of paper to collect and no trips to the office to hand them in.',
    whatsapp: 'Send by WhatsApp',
    email: 'Send by email',
    bookkeepingTitle: 'Paperless bookkeeping',
    bullets: ['Send your documents by WhatsApp', 'Or send them by email', 'No office visits needed'],
  },
  ru: {
    title: 'Без бумажной волокиты',
    message: 'Без бумажной волокиты: присылайте документы в WhatsApp или по электронной почте, а всё остальное мы берём на себя. Не нужно собирать бумаги и приезжать в офис, чтобы их передать.',
    bandText: 'Присылайте документы в WhatsApp или по электронной почте, а всё остальное мы берём на себя. Не нужно собирать бумаги и приезжать в офис, чтобы их передать.',
    whatsapp: 'Отправить в WhatsApp',
    email: 'Отправить по почте',
    bookkeepingTitle: 'Бухгалтерия без бумажной волокиты',
    bullets: ['Отправляйте документы в WhatsApp', 'Или присылайте их по электронной почте', 'Приезжать в офис не нужно'],
  },
}
