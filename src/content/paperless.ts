import type { Locale } from '../i18n/types'

export const PAPERLESS: Record<
  Locale,
  { title: string; message: string; bandText: string; chat: { aria: string; name: string; role: string; files: string[]; reply: string; received: string; today: string }; whatsapp: string; email: string; bookkeepingTitle: string; bullets: string[] }
> = {
  he: {
    chat: {
      aria: 'שליחת מסמכים לרואת החשבון בוואטסאפ',
      name: 'סוניה בלקינד אטיאס',
      role: 'רואת חשבון',
      files: ['חשבונית.pdf', 'קבלה.jpg', 'תלוש שכר.pdf'],
      reply: 'קיבלתי, אני מטפלת בזה 👍',
      received: 'המסמכים התקבלו',
      today: 'היום',
    },
    title: 'שירות ללא ניירת',
    message: 'שירות ללא ניירת: שולחים את המסמכים בוואטסאפ או במייל, ואנחנו מטפלים בכל השאר. בלי לאסוף ניירות ובלי להגיע למשרד כדי למסור אותם.',
    bandText: 'שולחים את המסמכים בוואטסאפ או במייל, ואנחנו מטפלים בכל השאר. בלי לאסוף ניירות ובלי להגיע למשרד כדי למסור אותם.',
    whatsapp: 'שליחה בוואטסאפ',
    email: 'שליחה במייל',
    bookkeepingTitle: 'הנהלת חשבונות בלי ניירת',
    bullets: ['שולחים את המסמכים בוואטסאפ', 'או שולחים אותם במייל', 'אין צורך להגיע למשרד'],
  },
  en: {
    chat: {
      aria: 'Sending documents to the accountant on WhatsApp',
      name: 'Sonia Balkind Atias',
      role: 'CPA',
      files: ['Invoice.pdf', 'Receipt.jpg', 'Payslip.pdf'],
      reply: 'Got it, I’m on it 👍',
      received: 'Documents received',
      today: 'Today',
    },
    title: 'Paperless service',
    message: 'Paperless service: send us your documents by WhatsApp or email and we take care of the rest. No piles of paper to collect and no trips to the office to hand them in.',
    bandText: 'Send us your documents by WhatsApp or email and we take care of the rest. No piles of paper to collect and no trips to the office to hand them in.',
    whatsapp: 'Send by WhatsApp',
    email: 'Send by email',
    bookkeepingTitle: 'Paperless bookkeeping',
    bullets: ['Send your documents by WhatsApp', 'Or send them by email', 'No office visits needed'],
  },
  ru: {
    chat: {
      aria: 'Отправка документов бухгалтеру в WhatsApp',
      name: 'Соня Балкинд Атиас',
      role: 'Бухгалтер-аудитор',
      files: ['Счёт.pdf', 'Квитанция.jpg', 'Расчётный листок.pdf'],
      reply: 'Получила, займусь 👍',
      received: 'Документы получены',
      today: 'Сегодня',
    },
    title: 'Без бумажной волокиты',
    message: 'Без бумажной волокиты: присылайте документы в WhatsApp или по электронной почте, а всё остальное мы берём на себя. Не нужно собирать бумаги и приезжать в офис, чтобы их передать.',
    bandText: 'Присылайте документы в WhatsApp или по электронной почте, а всё остальное мы берём на себя. Не нужно собирать бумаги и приезжать в офис, чтобы их передать.',
    whatsapp: 'Отправить в WhatsApp',
    email: 'Отправить по почте',
    bookkeepingTitle: 'Бухгалтерия без бумажной волокиты',
    bullets: ['Отправляйте документы в WhatsApp', 'Или присылайте их по электронной почте', 'Приезжать в офис не нужно'],
  },
}
