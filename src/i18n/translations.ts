import type { Locale } from './types'
import { mergeTranslations } from './mergeTranslations'

const en = {
  meta: {
    title: 'Sonia Balkind Atias, CPA',
    description: 'Accounting, payroll, tax refund and annual report services in Or Akiva, Israel, in Hebrew and Russian.',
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
    guides: 'Guides',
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
  servicePage: {
    breadcrumbAria: 'Breadcrumb',
    why: 'Why it matters',
    whoFor: "Who it's for",
    included: "What's included",
    how: 'How we work',
    faq: 'Frequently asked questions',
    related: 'Related services',
  },
  servicesIndex: {
    metaTitle: 'Accounting & CPA services in Or Akiva | Sonia Balkind Atias, CPA',
    metaDescription:
      'Bookkeeping, payroll, tax refunds, annual reports, audit and business consulting in Or Akiva. Personal service in Hebrew and Russian.',
    h1: 'Accounting & CPA services in Or Akiva',
    intro:
      'From day-to-day bookkeeping to annual reports, audit and business consulting, here is what we can do for your business or your family. Choose a service to read more, or book a meeting and we will find the right fit together.',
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
    accessibility: 'Accessibility statement',
    privacy: 'Privacy policy',
    areasTitle: 'Areas served',
  },
  areaPage: {
    servicesTitle: 'Services for clients {place}',
    faqTitle: 'Questions from clients {place}',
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
    metaTitle: 'Accountant (CPA) in Or Akiva | Sonia Balkind Atias, CPA',
    metaDescription:
      'Sonia Balkind Atias, CPA in Or Akiva: bookkeeping, payroll, tax refunds and annual reports. Personal service in Hebrew and Russian.',
    hero: {
      eyebrow: 'Personal service · Fast response · Ongoing support',
      kicker: 'CPA in Or Akiva',
      title: 'Your numbers in safe hands',
      subtitle:
        'Bookkeeping, annual reports, tax refunds and ongoing support for the self-employed, businesses and companies. Personal attention, high availability and full transparency at every step.',
      book: 'Book a meeting',
      call: 'Call',
      whatsapp: 'WhatsApp',
      portraitAlt: 'Portrait placeholder',
      photoAlt: 'Accounting office in Or Akiva',
    },
    trust: {
      aria: 'Why clients trust us',
      items: [
        { title: 'Licensed CPA', text: 'License no. {license}' },
        { title: '{years}+ years of experience', text: 'In accounting and tax' },
        { title: 'Hebrew and Russian', text: 'Service in your language' },
        { title: 'Payroll auditor certificate', text: 'Payslips checked thoroughly' },
      ],
    },
    services: {
      title: 'Our services',
      subtitle: 'Everything your business and your family need from an accountant, in one place.',
      all: 'All services',
      more: 'Learn more',
    },
    why: {
      title: 'Why choose us',
      items: [
        { title: 'Personal attention', text: 'You talk directly to your accountant, not to a call center. Every question gets a quick, clear answer.' },
        { title: 'Saving you money', text: 'Sound tax planning, every deductible expense and tax credit put to use, and ongoing follow-up so you don’t pay more than you should.' },
        { title: 'Peace of mind', text: 'We track the deadlines and filings for you, so you can focus on your business and your family.' },
      ],
    },
    how: {
      title: 'How it works',
      steps: [
        { title: 'Introductory meeting', text: 'We get to know you, hear what you need and explain how we can help.' },
        { title: 'Getting organized', text: 'We collect the documents, set up your file and agree on how we work together.' },
        { title: 'Ongoing accompaniment', text: 'We handle reports and deadlines and stay available for your questions.' },
      ],
    },
    areas: {
      title: 'Areas we serve',
      subtitle: 'Based in Or Akiva and serving clients across the region.',
      list: [
        'Or Akiva',
        'Caesarea',
        'Binyamina',
        'Pardes Hanna-Karkur',
        'Zichron Yaakov',
        'Hadera',
        'Jisr az-Zarqa',
      ],
    },
    cta: {
      title: 'Book an introductory meeting',
      text: 'Tell us about your business or your situation, and we will take it from there.',
      book: 'Book a meeting',
      whatsapp: 'Message on WhatsApp',
    },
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
    description: 'שירותי הנהלת חשבונות, חשבות שכר, החזרי מס ודוחות שנתיים באור עקיבא, בעברית וברוסית.',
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
    guides: 'מדריכים',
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
  servicePage: {
    breadcrumbAria: 'פירורי לחם',
    why: 'למה זה חשוב',
    whoFor: 'למי זה מתאים',
    included: 'מה כלול בשירות',
    how: 'איך עובדים',
    faq: 'שאלות נפוצות',
    related: 'שירותים נוספים',
  },
  servicesIndex: {
    metaTitle: 'שירותי ראיית חשבון באור עקיבא | סוניה בלקינד אטיאס',
    metaDescription:
      'הנהלת חשבונות, חשבות שכר, החזרי מס, דוחות שנתיים, ביקורת וייעוץ עסקי באור עקיבא. שירות אישי בעברית וברוסית.',
    h1: 'שירותי ראיית חשבון באור עקיבא',
    intro:
      'מהנהלת חשבונות שוטפת ועד דוחות שנתיים, ביקורת וייעוץ עסקי: כאן תמצאו מה אפשר לעשות עבור העסק או המשפחה שלכם. בחרו שירות כדי לקרוא עוד, או קבעו פגישה ונמצא יחד את הפתרון המתאים.',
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
    accessibility: 'הצהרת נגישות',
    privacy: 'מדיניות פרטיות',
    areasTitle: 'אזורי שירות',
  },
  areaPage: {
    servicesTitle: 'שירותים ללקוחות {place}',
    faqTitle: 'שאלות של לקוחות {place}',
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
    metaTitle: 'רואה חשבון באור עקיבא | סוניה בלקינד אטיאס, רואת חשבון',
    metaDescription:
      'סוניה בלקינד אטיאס, רואת חשבון באור עקיבא: הנהלת חשבונות, חשבות שכר, החזרי מס ודוח שנתי. שירות אישי בעברית וברוסית.',
    hero: {
      eyebrow: 'שירות אישי · מענה מהיר · ליווי שוטף',
      kicker: 'רואת חשבון באור עקיבא',
      title: 'המספרים שלכם בידיים בטוחות',
      subtitle:
        'הנהלת חשבונות, דוחות שנתיים, החזרי מס וליווי שוטף לעצמאים, לעסקים ולחברות. יחס אישי, זמינות גבוהה ושקיפות מלאה בכל שלב.',
      book: 'קביעת פגישה',
      call: 'התקשרו',
      whatsapp: 'וואטסאפ',
      portraitAlt: 'מקום לתמונה',
      photoAlt: 'משרד רואת חשבון באור עקיבא',
    },
    trust: {
      aria: 'למה לקוחות סומכים עלינו',
      items: [
        { title: 'רואת חשבון מוסמכת', text: 'רישיון מס׳ {license}' },
        { title: '{years}+ שנות ניסיון', text: 'בהנהלת חשבונות ובמיסוי' },
        { title: 'עברית ורוסית', text: 'שירות בשפה שנוחה לכם' },
        { title: 'בעלת תעודת בודקת שכר', text: 'התלושים נבדקים ביסודיות' },
      ],
    },
    services: {
      title: 'השירותים שלנו',
      subtitle: 'כל מה שהעסק והמשפחה שלכם צריכים מרואת חשבון, במקום אחד.',
      all: 'לכל השירותים',
      more: 'לפרטים נוספים',
    },
    why: {
      title: 'למה לבחור בנו',
      items: [
        { title: 'יחס אישי', text: 'אתם מדברים ישירות עם רואה החשבון שלכם, לא עם מוקד. כל שאלה מקבלת מענה מהיר וברור.' },
        { title: 'חוסכים לכם כסף', text: 'תכנון מס נכון, ניצול כל ההוצאות המוכרות והזיכויים, ומעקב שוטף כדי שלא תשלמו יותר מדי.' },
        { title: 'שקט נפשי', text: 'אנחנו עוקבים אחרי המועדים והדיווחים בשבילכם, כדי שתוכלו להתרכז בעסק ובמשפחה.' },
      ],
    },
    how: {
      title: 'איך זה עובד',
      steps: [
        { title: 'פגישת היכרות', text: 'נכיר אתכם, נשמע מה אתם צריכים ונסביר איך אפשר לעזור.' },
        { title: 'התארגנות', text: 'נאסוף את המסמכים, נקים את התיק ונסכים על דרך העבודה המשותפת.' },
        { title: 'ליווי שוטף', text: 'נטפל בדיווחים ובמועדים, ונשאר זמינים לכל שאלה.' },
      ],
    },
    areas: {
      title: 'אזורי שירות',
      subtitle: 'המשרד באור עקיבא, ומשרת לקוחות בכל האזור.',
      list: [
        'אור עקיבא',
        'קיסריה',
        'בנימינה',
        'פרדס חנה-כרכור',
        'זכרון יעקב',
        'חדרה',
        'ג׳סר א-זרקא',
      ],
    },
    cta: {
      title: 'קבעו פגישת היכרות',
      text: 'ספרו לנו על העסק או על המצב שלכם, ומשם נמשיך יחד.',
      book: 'קביעת פגישה',
      whatsapp: 'שלחו הודעה בוואטסאפ',
    },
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
    title: 'Соня Балкинд Атиас, бухгалтер-аудитор (CPA)',
    description: 'Бухгалтерия, зарплата, возврат налогов и годовые отчёты в Ор-Акиве, Израиль, на русском и иврите.',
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
    guides: 'Руководства',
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
  servicePage: {
    breadcrumbAria: 'Навигационная цепочка',
    why: 'Почему это важно',
    whoFor: 'Для кого эта услуга',
    included: 'Что входит',
    how: 'Как мы работаем',
    faq: 'Частые вопросы',
    related: 'Другие услуги',
  },
  servicesIndex: {
    metaTitle: 'Бухгалтерские услуги в Ор-Акиве | Соня Балкинд Атиас, CPA',
    metaDescription:
      'Бухгалтерия, зарплата, возврат налогов, годовые отчёты, аудит и бизнес-консультации в Ор-Акиве. Личное обслуживание на русском и иврите.',
    h1: 'Бухгалтерские услуги в Ор-Акиве',
    intro:
      'От ежедневной бухгалтерии до годовых отчётов, аудита и бизнес-консультаций: здесь вы найдёте то, чем мы можем помочь вашему бизнесу и семье. Выберите услугу, чтобы узнать подробнее, или запишитесь на встречу — вместе подберём подходящее решение.',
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
    accessibility: 'Заявление о доступности',
    privacy: 'Политика конфиденциальности',
    areasTitle: 'Где мы работаем',
  },
  areaPage: {
    servicesTitle: 'Услуги для клиентов {place}',
    faqTitle: 'Вопросы клиентов {place}',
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
    metaTitle: 'Бухгалтер в Ор-Акиве | Соня Балкинд Атиас, CPA',
    metaDescription:
      'Соня Балкинд Атиас, бухгалтер-аудитор (CPA) в Ор-Акиве: бухгалтерия, зарплата, возврат налогов и годовой отчёт. Личное обслуживание на иврите и русском.',
    hero: {
      eyebrow: 'Личное обслуживание · Быстрый ответ · Постоянное сопровождение',
      kicker: 'Бухгалтер-аудитор в Ор-Акиве',
      title: 'Ваши цифры в надёжных руках',
      subtitle:
        'Бухгалтерия, годовые отчёты, возврат налогов и постоянное сопровождение для самозанятых, бизнесов и компаний. Личный подход, высокая доступность и полная прозрачность на каждом этапе.',
      book: 'Записаться на встречу',
      call: 'Позвонить',
      whatsapp: 'WhatsApp',
      portraitAlt: 'Место для фотографии',
      photoAlt: 'Бухгалтерский офис в Ор-Акиве',
    },
    trust: {
      aria: 'Почему нам доверяют',
      items: [
        { title: 'Лицензированный CPA', text: 'Лицензия № {license}' },
        { title: 'Опыт — {years}+ лет', text: 'В бухгалтерии и налогах' },
        { title: 'Иврит и русский', text: 'Обслуживание на удобном вам языке' },
        { title: 'Сертификат проверяющего по зарплате', text: 'Тщательная проверка расчётных листков' },
      ],
    },
    services: {
      title: 'Наши услуги',
      subtitle: 'Всё, что нужно вашему бизнесу и семье от бухгалтера, в одном месте.',
      all: 'Все услуги',
      more: 'Подробнее',
    },
    why: {
      title: 'Почему выбирают нас',
      items: [
        { title: 'Личный подход', text: 'Вы общаетесь напрямую со своим бухгалтером, а не с колл-центром. На каждый вопрос — быстрый и понятный ответ.' },
        { title: 'Экономим ваши деньги', text: 'Грамотное налоговое планирование, учёт всех признаваемых расходов и налоговых льгот и постоянный контроль, чтобы вы не переплачивали.' },
        { title: 'Спокойствие', text: 'Мы следим за сроками и отчётностью за вас, чтобы вы могли сосредоточиться на бизнесе и семье.' },
      ],
    },
    how: {
      title: 'Как это работает',
      steps: [
        { title: 'Знакомство', text: 'Мы знакомимся, узнаём, что вам нужно, и объясняем, чем можем помочь.' },
        { title: 'Наведение порядка', text: 'Собираем документы, открываем дело и договариваемся о формате работы.' },
        { title: 'Постоянное сопровождение', text: 'Занимаемся отчётностью и сроками и остаёмся на связи по любым вопросам.' },
      ],
    },
    areas: {
      title: 'Где мы работаем',
      subtitle: 'Офис в Ор-Акиве, клиенты по всему региону.',
      list: [
        'Ор-Акива',
        'Кейсария',
        'Биньямина',
        'Пардес-Хана-Каркур',
        'Зихрон-Яаков',
        'Хадера',
        'Джиср-эз-Зарка',
      ],
    },
    cta: {
      title: 'Запишитесь на встречу-знакомство',
      text: 'Расскажите о своём бизнесе или ситуации, а дальше мы всё обсудим вместе.',
      book: 'Записаться на встречу',
      whatsapp: 'Написать в WhatsApp',
    },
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
