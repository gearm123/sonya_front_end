import type { Locale } from '../i18n/types'
import type { ServiceFaq } from './services/types'

export interface AreaContent {
  h1: string
  metaTitle: string
  metaDescription: string
  /** 3–4 sentences, written separately for each city. */
  intro: string
  faqs: ServiceFaq[]
}

export interface Area {
  /** Same in all languages: /accountant-caesarea etc. */
  slug: string
  name: Record<Locale, string>
  /** "in <city>" with the preposition/case already applied. */
  in: Record<Locale, string>
  content: Record<Locale, AreaContent>
}

export const AREAS = [
  {
    slug: 'accountant-or-akiva',
    name: { he: 'אור עקיבא', en: 'Or Akiva', ru: 'Ор-Акива' },
    in: { he: 'באור עקיבא', en: 'in Or Akiva', ru: 'в Ор-Акиве' },
    content: {
      he: {
        h1: 'רואת חשבון באור עקיבא',
        metaTitle: 'רואת חשבון באור עקיבא | סוניה בלקינד אטיאס',
        metaDescription: 'משרד רואת חשבון בפארק התעשייה הצפוני באור עקיבא. הנהלת חשבונות, שכר, החזרי מס ודוחות שנתיים, בעברית וברוסית.',
        intro:
          'המשרד שלנו נמצא כאן, בפארק התעשייה הצפוני של אור עקיבא, בקומה הראשונה. תושבי העיר ובעלי עסקים מהסביבה הקרובה יכולים פשוט להגיע לפגישה פנים אל פנים, בלי לנסוע רחוק. מי שמעדיף יכול להתקשר, לכתוב בוואטסאפ או לעבוד בשיחת וידאו ולהעביר מסמכים בצורה דיגיטלית. בכל מקרה מדברים עם רואת החשבון עצמה, בעברית או ברוסית.',
        faqs: [
          { q: 'איפה בדיוק המשרד?', a: 'המשרד נמצא ברחוב האילן 22, בפארק התעשייה הצפוני של אור עקיבא, בקומה הראשונה. בדף יצירת הקשר יש מפה וקישור לוויז.' },
          { q: 'אני עצמאי באור עקיבא. אפשר להתחיל לעבוד איתכם בלי פגישה במשרד?', a: 'בהחלט. הפגישה הראשונה יכולה להתקיים במשרד, בטלפון או בווידאו, ואת המסמכים אפשר להעביר בדואר אלקטרוני או בוואטסאפ. תבחרו את הדרך הנוחה לכם.' },
          { q: 'האם אפשר לקבל שירות ברוסית?', a: 'כן. סוניה דוברת רוסית ועברית, ואפשר לנהל את כל ההתכתבות והשיחות בכל אחת מהשפות.' },
        ],
      },
      en: {
        h1: 'Accountant in Or Akiva',
        metaTitle: 'Accountant in Or Akiva | Sonia Balkind Attias, CPA',
        metaDescription: 'A CPA office in the Northern Industrial Park in Or Akiva. Bookkeeping, payroll, tax refunds and annual reports, in Hebrew and Russian.',
        intro:
          'Our office is right here in Or Akiva, on the first floor in the Northern Industrial Park. Residents and local business owners can simply come in for a face-to-face meeting without traveling far. If you prefer, you can call, message on WhatsApp or work over video and send documents digitally. Either way, you speak with the accountant herself, in Hebrew or Russian.',
        faqs: [
          { q: 'Where exactly is the office?', a: 'At 22 Ha’ilan St., in the Northern Industrial Park of Or Akiva, on the first floor. The contact page has a map and a Waze link.' },
          { q: 'I am self-employed in Or Akiva. Can I start without visiting the office?', a: 'Of course. The first meeting can take place at the office, by phone or on video, and documents can be sent by email or WhatsApp. Pick whatever is easiest for you.' },
          { q: 'Can I be served in Russian?', a: 'Yes. Sonia speaks Russian and Hebrew, and all conversations and correspondence can be in either language.' },
        ],
      },
      ru: {
        h1: 'Бухгалтер в Ор-Акиве',
        metaTitle: 'Бухгалтер в Ор-Акиве | Соня Балкинд Аттиас, CPA',
        metaDescription: 'Бухгалтерский офис в северной промзоне Ор-Акивы. Бухгалтерия, зарплата, возврат налогов и годовые отчёты на русском и иврите.',
        intro:
          'Наш офис находится прямо в Ор-Акиве — на первом этаже в северной промзоне. Жители города и владельцы бизнеса поблизости могут просто прийти на личную встречу, никуда не уезжая далеко. Если удобнее, можно позвонить, написать в WhatsApp или поговорить по видеосвязи, а документы передавать в электронном виде. В любом случае вы общаетесь с самим бухгалтером — на русском или иврите.',
        faqs: [
          { q: 'Где находится офис?', a: 'По адресу ул. ха-Илан 22, северная промзона Ор-Акивы, первый этаж. На странице «Контакты» есть карта и ссылка для Waze.' },
          { q: 'Я самозанятый и живу в Ор-Акиве. Можно начать без визита в офис?', a: 'Конечно. Первая встреча может пройти в офисе, по телефону или по видеосвязи, а документы можно прислать по почте или в WhatsApp. Выбирайте то, что вам удобнее.' },
          { q: 'Можно ли обслуживаться на русском?', a: 'Да. Соня говорит на русском и иврите, и все разговоры и переписку можно вести на любом из этих языков.' },
        ],
      },
    },
  },
  {
    slug: 'accountant-caesarea',
    name: { he: 'קיסריה', en: 'Caesarea', ru: 'Кейсария' },
    in: { he: 'בקיסריה', en: 'in Caesarea', ru: 'в Кейсарии' },
    content: {
      he: {
        h1: 'רואה חשבון בקיסריה',
        metaTitle: 'רואה חשבון בקיסריה | סוניה בלקינד אטיאס',
        metaDescription: 'רואת חשבון לתושבי קיסריה ולעסקים בה: הנהלת חשבונות, החזרי מס, דוחות שנתיים והצהרות הון. משרד באור עקיבא, בעברית וברוסית.',
        intro:
          'קיסריה ואור עקיבא שכנות, והמשרד שלנו בפארק התעשייה הצפוני של אור עקיבא נמצא במרחק נסיעה קצרה. עם זאת, רבים מהלקוחות מקיסריה מעדיפים לנהל הכול מרחוק: שיחה קצרה בטלפון, מסמכים שנשלחים בוואטסאפ או בדואר אלקטרוני, ופגישת וידאו כשצריך. כך חוסכים זמן, ושומרים על קשר ישיר עם רואת החשבון שמכירה את העניינים שלכם. אפשר כמובן גם להגיע לפגישה במשרד.',
        faqs: [
          { q: 'צריך להגיע אליכם פיזית אם אני גר בקיסריה?', a: 'לא בהכרח. הרבה מהעבודה מתנהלת בצורה דיגיטלית, ופגישה במשרד היא אפשרות ולא חובה.' },
          { q: 'אתם מטפלים גם בעסקים שפועלים בקיסריה?', a: 'כן, לעסקים באזור קיסריה אנחנו מציעים את אותם שירותים כמו לכל לקוח: הנהלת חשבונות, שכר, דיווחים לרשויות וייעוץ.' },
          { q: 'אפשר לטפל בהצהרת הון או בדוח שנתי בלי לעבור פגישות רבות?', a: 'ברוב המקרים כן. מעבירים את המסמכים הנדרשים, עוברים על הטיוטה בשיחה, ורק אז מגישים. אם נדרשת פגישה, היא תתואם בהתאם לנוחות שלכם.' },
        ],
      },
      en: {
        h1: 'Accountant in Caesarea',
        metaTitle: 'Accountant in Caesarea | Sonia Balkind Attias, CPA',
        metaDescription: 'An accountant for Caesarea residents and businesses: bookkeeping, tax refunds, annual returns and capital declarations. Office in Or Akiva, in Hebrew and Russian.',
        intro:
          'Caesarea and Or Akiva are neighbors, and our office in Or Akiva’s Northern Industrial Park is a short drive away. Still, many clients from Caesarea prefer to run everything remotely: a quick phone call, documents sent by WhatsApp or email, and a video meeting when needed. It saves time while keeping a direct line to the accountant who knows your affairs. You are, of course, always welcome at the office too.',
        faqs: [
          { q: 'Do I need to come to you in person if I live in Caesarea?', a: 'Not necessarily. Much of the work is done digitally, and a meeting at the office is an option rather than a requirement.' },
          { q: 'Do you also work with businesses operating in Caesarea?', a: 'Yes. Businesses in the Caesarea area get the same services as any client: bookkeeping, payroll, reporting to the authorities and advice.' },
          { q: 'Can a capital declaration or annual return be handled without many meetings?', a: 'In most cases, yes. You send the required documents, we go over the draft in a call, and only then file. If a meeting is needed, we schedule it around you.' },
        ],
      },
      ru: {
        h1: 'Бухгалтер в Кейсарии',
        metaTitle: 'Бухгалтер в Кейсарии | Соня Балкинд Аттиас, CPA',
        metaDescription: 'Бухгалтер для жителей и бизнеса Кейсарии: бухгалтерия, возврат налогов, годовые отчёты и декларации о капитале. Офис в Ор-Акиве, на русском и иврите.',
        intro:
          'Кейсария и Ор-Акива — соседи, и наш офис в северной промзоне Ор-Акивы находится совсем недалеко. Тем не менее многие клиенты из Кейсарии предпочитают решать всё дистанционно: короткий звонок, документы в WhatsApp или на почту и видеовстреча, когда она нужна. Так экономится время, а связь с бухгалтером, который знает ваши дела, остаётся прямой. Приехать на встречу в офис тоже можно в любой момент.',
        faqs: [
          { q: 'Нужно ли приезжать лично, если я живу в Кейсарии?', a: 'Необязательно. Значительная часть работы делается дистанционно, а встреча в офисе — это возможность, а не обязанность.' },
          { q: 'Вы работаете с бизнесом, который находится в Кейсарии?', a: 'Да. Компании и предприниматели в районе Кейсарии получают те же услуги, что и остальные клиенты: бухгалтерию, зарплату, отчётность и консультации.' },
          { q: 'Можно ли оформить декларацию о капитале или годовой отчёт без множества встреч?', a: 'В большинстве случаев да. Вы присылаете нужные документы, мы разбираем черновик по телефону и только потом подаём. Если встреча всё же понадобится, назначим её в удобное для вас время.' },
        ],
      },
    },
  },
  {
    slug: 'accountant-pardes-hanna-karkur',
    name: { he: 'פרדס חנה-כרכור', en: 'Pardes Hanna-Karkur', ru: 'Пардес-Хана-Каркур' },
    in: { he: 'בפרדס חנה-כרכור', en: 'in Pardes Hanna-Karkur', ru: 'в Пардес-Хане-Карку' },
    content: {
      he: {
        h1: 'רואה חשבון בפרדס חנה-כרכור',
        metaTitle: 'רואה חשבון בפרדס חנה-כרכור | סוניה בלקינד אטיאס',
        metaDescription: 'רואת חשבון לתושבי פרדס חנה-כרכור: החזרי מס, דוחות שנתיים, חשבות שכר והנהלת חשבונות לעצמאים ולמשפחות. משרד באור עקיבא.',
        intro:
          'לתושבי פרדס חנה-כרכור יש גישה נוחה למשרד שלנו באור עקיבא, שנמצא בנסיעה קצרה. אנחנו עובדים הרבה עם עצמאים ומשפחות מהאזור, ומטפלים בכל מה שקשור לדוחות, להחזרי מס ולשכר של עובדים. אם אין לכם זמן להגיע, אפשר לסדר הכול בטלפון, בוואטסאפ ובשיחת וידאו. הפגישה הראשונה היא תמיד היכרות פשוטה, בלי התחייבות.',
        faqs: [
          { q: 'אני שכיר מפרדס חנה. האם כדאי לבדוק זכאות להחזר מס?', a: 'כדאי, במיוחד אם החלפתם עבודה או עבדתם רק חלק מהשנה. בדיקה ראשונית פשוטה ואומרת אם יש טעם להגיש בקשה.' },
          { q: 'יש לי עסק קטן בכרכור. אפשר להעביר אליכם את הנהלת החשבונות?', a: 'כן, וגם באמצע השנה. נסקור את מצב הספרים, נשלים מה שחסר ונמשיך משם.' },
          { q: 'זה מתאים גם למי שמדבר רוסית בבית?', a: 'בהחלט. השירות ניתן בעברית וברוסית, וכל אחד מבני המשפחה יכול לדבר בשפה הנוחה לו.' },
        ],
      },
      en: {
        h1: 'Accountant in Pardes Hanna-Karkur',
        metaTitle: 'Accountant in Pardes Hanna-Karkur | Sonia Balkind Attias, CPA',
        metaDescription: 'An accountant for Pardes Hanna-Karkur residents: tax refunds, annual returns, payroll and bookkeeping for the self-employed and families. Office in Or Akiva.',
        intro:
          'Residents of Pardes Hanna-Karkur can reach our Or Akiva office with a short drive. We work with many self-employed people and families from the area, handling returns, tax refunds and payroll for employees. If you are short on time, everything can be arranged by phone, on WhatsApp or over video. The first meeting is always a simple introduction with no commitment.',
        faqs: [
          { q: 'I am an employee living in Pardes Hanna. Is it worth checking for a refund?', a: 'It often is, especially if you changed jobs or worked only part of the year. A first check is simple and tells you whether a request makes sense.' },
          { q: 'I run a small business in Karkur. Can I hand over my bookkeeping?', a: 'Yes, even mid-year. We review the state of the books, fill in what is missing and carry on from there.' },
          { q: 'Does this work if we speak Russian at home?', a: 'Absolutely. Service is in Hebrew and Russian, and each family member can use the language they are comfortable with.' },
        ],
      },
      ru: {
        h1: 'Бухгалтер в Пардес-Хане-Карку',
        metaTitle: 'Бухгалтер в Пардес-Хане-Карку | Соня Балкинд Аттиас, CPA',
        metaDescription: 'Бухгалтер для жителей Пардес-Ханы-Каркура: возврат налогов, годовые отчёты, зарплата и бухгалтерия для самозанятых и семей. Офис в Ор-Акиве.',
        intro:
          'Жителям Пардес-Ханы-Каркура наш офис в Ор-Акиве доступен в пределах недолгой поездки. Мы много работаем с самозанятыми и семьями из этого района: занимаемся отчётами, возвратом налогов и зарплатой для работников. Если времени на поездку нет, всё можно решить по телефону, в WhatsApp или по видеосвязи. Первая встреча — это всегда простое знакомство без обязательств.',
        faqs: [
          { q: 'Я наёмный работник из Пардес-Ханы. Стоит ли проверить право на возврат налога?', a: 'Часто стоит, особенно если вы меняли работу или работали лишь часть года. Первичная проверка проста и покажет, есть ли смысл подавать заявление.' },
          { q: 'У меня небольшой бизнес в Каркуре. Можно передать вам бухгалтерию?', a: 'Да, даже посреди года. Мы посмотрим, в каком состоянии учёт, доделаем недостающее и продолжим работу.' },
          { q: 'Подойдёт ли это, если дома мы говорим по-русски?', a: 'Конечно. Мы работаем на русском и иврите, и каждый член семьи может общаться на удобном ему языке.' },
        ],
      },
    },
  },
  {
    slug: 'accountant-hadera',
    name: { he: 'חדרה', en: 'Hadera', ru: 'Хадера' },
    in: { he: 'בחדרה', en: 'in Hadera', ru: 'в Хадере' },
    content: {
      he: {
        h1: 'רואה חשבון בחדרה',
        metaTitle: 'רואה חשבון בחדרה | סוניה בלקינד אטיאס',
        metaDescription: 'רואת חשבון דוברת רוסית לעסקים ולמשפחות בחדרה: הנהלת חשבונות, חשבות שכר, דוחות שנתיים והחזרי מס. משרד באור עקיבא.',
        intro:
          'עסקים ותושבים מחדרה מגיעים אלינו לאור עקיבא, ומי שלא רוצה לנסוע מנהל הכול מרחוק. ללקוחות מחדרה אנחנו מציעים בעיקר הנהלת חשבונות שוטפת, חשבות שכר ודוחות שנתיים, וגם ליווי של עסקים חדשים. רואת חשבון דוברת רוסית זמינה לשיחה בטלפון ובוואטסאפ, ומסמכים נשלחים בצורה דיגיטלית. מי שמעדיף פגישה פנים אל פנים יכול לתאם אותה מראש.',
        faqs: [
          { q: 'יש לי חנות בחדרה. אתם עובדים עם עסקים כאלה?', a: 'כן. אנחנו מלווים עסקים קטנים בכמה תחומים, ויכולים להתאים את מבנה הדיווח והנהלת החשבונות לאופי הפעילות.' },
          { q: 'כמה קשה להעביר אליכם הנהלת חשבונות ממנהל חשבונות אחר?', a: 'לא קשה. אנחנו מבקשים את הנתונים הקיימים, בודקים אותם ומסדירים את ההעברה, כך שהעבודה נמשכת בלי הפסקה.' },
          { q: 'אני מעדיף לדבר ברוסית. זה אפשרי?', a: 'כן, בלי בעיה. אפשר לנהל את כל השיחות וההתכתבות ברוסית, ונעבור לעברית רק אם תרצו.' },
        ],
      },
      en: {
        h1: 'Accountant in Hadera',
        metaTitle: 'Accountant in Hadera | Sonia Balkind Attias, CPA',
        metaDescription: 'A Russian-speaking accountant for businesses and families in Hadera: bookkeeping, payroll, annual returns and tax refunds. Office in Or Akiva.',
        intro:
          'Businesses and residents from Hadera come to us in Or Akiva, and anyone who would rather not travel manages everything remotely. For Hadera clients we mostly handle ongoing bookkeeping, payroll and annual returns, and we also support new businesses. A Russian-speaking accountant is available by phone and WhatsApp, and documents are sent digitally. If you prefer to meet face to face, we can arrange it in advance.',
        faqs: [
          { q: 'I have a shop in Hadera. Do you work with businesses like that?', a: 'Yes. We support small businesses in many fields and can adapt the bookkeeping and reporting setup to the nature of the activity.' },
          { q: 'How hard is it to move my bookkeeping to you from another bookkeeper?', a: 'It is not hard. We ask for the existing records, review them and arrange the handover so the work continues without a gap.' },
          { q: 'I prefer to speak Russian. Is that possible?', a: 'Yes, no problem. All conversations and correspondence can be in Russian, and we switch to Hebrew only if you want to.' },
        ],
      },
      ru: {
        h1: 'Бухгалтер в Хадере',
        metaTitle: 'Бухгалтер в Хадере | Соня Балкинд Аттиас, CPA',
        metaDescription: 'Русскоязычный бухгалтер для бизнеса и семей в Хадере: бухгалтерия, зарплата, годовые отчёты и возврат налогов. Офис в Ор-Акиве.',
        intro:
          'Предприниматели и жители Хадеры приезжают к нам в Ор-Акиву, а те, кто не хочет тратить время на дорогу, ведут всё дистанционно. Клиентам из Хадеры мы чаще всего помогаем с текущей бухгалтерией, зарплатой и годовыми отчётами, а также сопровождаем новый бизнес. Русскоязычный бухгалтер на связи по телефону и в WhatsApp, документы передаются в электронном виде. Если удобнее встретиться лично, договоримся заранее.',
        faqs: [
          { q: 'У меня магазин в Хадере. Вы работаете с таким бизнесом?', a: 'Да. Мы сопровождаем малый бизнес в разных сферах и подстраиваем учёт и отчётность под характер деятельности.' },
          { q: 'Сложно ли перейти к вам от другого бухгалтера?', a: 'Нет. Мы запрашиваем имеющиеся данные, проверяем их и организуем передачу дел, чтобы работа шла без перерыва.' },
          { q: 'Мне удобнее говорить по-русски. Это возможно?', a: 'Да, без проблем. Все разговоры и переписку можно вести на русском, а на иврит мы переходим только по вашему желанию.' },
        ],
      },
    },
  },
  {
    slug: 'accountant-binyamina',
    name: { he: 'בנימינה', en: 'Binyamina', ru: 'Биньямина' },
    in: { he: 'בבנימינה', en: 'in Binyamina', ru: 'в Биньямине' },
    content: {
      he: {
        h1: 'רואה חשבון בבנימינה',
        metaTitle: 'רואה חשבון בבנימינה | סוניה בלקינד אטיאס',
        metaDescription: 'רואת חשבון בבנימינה והסביבה: פתיחת עסק, הנהלת חשבונות, שכר ודוחות שנתיים לעצמאים ולעסקים קטנים. משרד באור עקיבא.',
        intro:
          'בנימינה קרובה לאור עקיבא, ולכן קל להגיע למשרד שלנו בפארק התעשייה הצפוני. רבים מהפונים מבנימינה הם אנשים שפותחים עסק או עצמאים שרוצים סדר בספרים. אנחנו עוזרים לבחור מבנה מתאים, לפתוח תיקים ולהתחיל בצורה נכונה. את ההמשך אפשר לנהל גם בטלפון ובוואטסאפ, בעברית או ברוסית.',
        faqs: [
          { q: 'אני רוצה לפתוח עסק בבנימינה. מאיפה מתחילים?', a: 'מפגישת היכרות קצרה. נשמע על הרעיון, נסביר את האפשרויות ונלווה אתכם בפתיחת התיקים ברשויות.' },
          { q: 'האם אתם מתאימים לעסק קטן עם הכנסה לא קבועה?', a: 'כן. אנחנו מכירים את האתגרים של עסק קטן, כולל תזרים משתנה, ועוזרים לתכנן בהתאם.' },
          { q: 'אפשר לקבוע פגישה בשיחת וידאו במקום להגיע?', a: 'בוודאי. בטופס קביעת הפגישה בוחרים את סוג הפגישה, ואנחנו חוזרים אליכם לתיאום.' },
        ],
      },
      en: {
        h1: 'Accountant in Binyamina',
        metaTitle: 'Accountant in Binyamina | Sonia Balkind Attias, CPA',
        metaDescription: 'An accountant in Binyamina and the surrounding area: opening a business, bookkeeping, payroll and annual returns for the self-employed and small businesses.',
        intro:
          'Binyamina is close to Or Akiva, so our office in the Northern Industrial Park is easy to reach. Many of those who contact us from Binyamina are opening a business or are self-employed people who want order in their books. We help you choose a suitable structure, set up your files and start off right. After that, things can continue by phone and WhatsApp, in Hebrew or Russian.',
        faqs: [
          { q: 'I want to open a business in Binyamina. Where do I start?', a: 'With a short introductory meeting. We hear about the idea, explain the options and guide you through registering with the authorities.' },
          { q: 'Are you suitable for a small business with irregular income?', a: 'Yes. We know the challenges of a small business, including uneven cash flow, and help you plan around them.' },
          { q: 'Can I book a video call instead of coming in?', a: 'Of course. On the booking form you choose the meeting type, and we get back to you to arrange it.' },
        ],
      },
      ru: {
        h1: 'Бухгалтер в Биньямине',
        metaTitle: 'Бухгалтер в Биньямине | Соня Балкинд Аттиас, CPA',
        metaDescription: 'Бухгалтер в Биньямине и окрестностях: открытие бизнеса, бухгалтерия, зарплата и годовые отчёты для самозанятых и малого бизнеса. Офис в Ор-Акиве.',
        intro:
          'Биньямина расположена рядом с Ор-Акивой, поэтому до нашего офиса в северной промзоне легко добраться. Многие, кто обращается к нам из Биньямины, только открывают бизнес или работают самостоятельно и хотят навести порядок в учёте. Мы помогаем выбрать подходящую форму, оформить дела в налоговом управлении и начать всё правильно. Дальше работать можно по телефону и в WhatsApp — на русском или иврите.',
        faqs: [
          { q: 'Я хочу открыть бизнес в Биньямине. С чего начать?', a: 'С короткой встречи-знакомства. Мы выслушаем идею, расскажем о вариантах и поможем зарегистрироваться в нужных органах.' },
          { q: 'Подходите ли вы малому бизнесу с нерегулярным доходом?', a: 'Да. Мы знаем трудности малого бизнеса, включая неровный денежный поток, и помогаем планировать с их учётом.' },
          { q: 'Можно ли записаться на видеовстречу, а не приезжать?', a: 'Конечно. В форме записи вы выбираете формат встречи, а мы перезваниваем, чтобы всё согласовать.' },
        ],
      },
    },
  },
  {
    slug: 'accountant-zichron-yaakov',
    name: { he: 'זכרון יעקב', en: 'Zichron Yaakov', ru: 'Зихрон-Яаков' },
    in: { he: 'בזכרון יעקב', en: 'in Zichron Yaakov', ru: 'в Зихрон-Яакове' },
    content: {
      he: {
        h1: 'רואה חשבון בזכרון יעקב',
        metaTitle: 'רואה חשבון בזכרון יעקב | סוניה בלקינד אטיאס',
        metaDescription: 'רואת חשבון לתושבי זכרון יעקב ולעסקים בה: ליווי מרחוק, הנהלת חשבונות, החזרי מס ודוחות שנתיים. משרד באור עקיבא.',
        intro:
          'מזכרון יעקב נוח לעבוד איתנו במיוחד מרחוק, כך שאין צורך לנסוע בכל פעם לאור עקיבא. שיחת טלפון, וידאו, וואטסאפ ומסמכים שנשלחים בדואר אלקטרוני מספיקים לרוב העניינים. כשכדאי להיפגש, המשרד בפארק התעשייה הצפוני מחכה לכם. הלקוחות מהאזור כוללים עצמאים, בעלי עסקים קטנים ומשפחות, בעברית וברוסית.',
        faqs: [
          { q: 'האם באמת אפשר לנהל הכול מרחוק?', a: 'ברוב המקרים כן. כמעט כל העבודה, מקבלת המסמכים ועד הגשת הדיווחים, אפשרית בצורה דיגיטלית.' },
          { q: 'אני בעל עסק קטן בזכרון. מה חשוב להכין לפני הפגישה הראשונה?', a: 'מספיק להביא תמונה כללית של העסק ומסמכים אחרונים אם יש, כמו חשבוניות או דפי בנק. את השאר נבנה יחד.' },
          { q: 'יש לכם שירות לדוברי רוסית באזור?', a: 'כן. סוניה דוברת רוסית, ואפשר לקבל הסברים ומענה בשפה הזאת.' },
        ],
      },
      en: {
        h1: 'Accountant in Zichron Yaakov',
        metaTitle: 'Accountant in Zichron Yaakov | Sonia Balkind Attias, CPA',
        metaDescription: 'An accountant for Zichron Yaakov residents and businesses: remote support, bookkeeping, tax refunds and annual returns. Office in Or Akiva.',
        intro:
          'From Zichron Yaakov, working with us remotely is especially convenient, so there is no need to drive to Or Akiva every time. A phone call, video, WhatsApp and documents sent by email cover most matters. When it makes sense to meet, our office in the Northern Industrial Park is ready for you. Clients from the area include the self-employed, small business owners and families, in Hebrew and Russian.',
        faqs: [
          { q: 'Can everything really be managed remotely?', a: 'In most cases, yes. Nearly all of the work, from receiving documents to filing reports, can be done digitally.' },
          { q: 'I own a small business in Zichron. What should I prepare for the first meeting?', a: 'A general picture of the business is enough, plus recent documents if you have them, such as invoices or bank statements. We build the rest together.' },
          { q: 'Do you offer service for Russian speakers in the area?', a: 'Yes. Sonia speaks Russian, so explanations and answers are available in that language.' },
        ],
      },
      ru: {
        h1: 'Бухгалтер в Зихрон-Яакове',
        metaTitle: 'Бухгалтер в Зихрон-Яакове | Соня Балкинд Аттиас, CPA',
        metaDescription: 'Бухгалтер для жителей и бизнеса Зихрон-Яакова: дистанционное сопровождение, бухгалтерия, возврат налогов и годовые отчёты. Офис в Ор-Акиве.',
        intro:
          'Из Зихрон-Яакова с нами особенно удобно работать дистанционно, поэтому ездить в Ор-Акиву каждый раз не придётся. Звонка, видеосвязи, WhatsApp и документов, отправленных по почте, хватает для большинства вопросов. Если встреча всё же нужна, офис в северной промзоне вас ждёт. Среди наших клиентов из этого района — самозанятые, владельцы небольших компаний и семьи, на русском и иврите.',
        faqs: [
          { q: 'Правда ли, что можно всё делать дистанционно?', a: 'В большинстве случаев да. Практически вся работа — от получения документов до подачи отчётов — возможна в электронном виде.' },
          { q: 'У меня небольшой бизнес в Зихроне. Что подготовить к первой встрече?', a: 'Достаточно общего представления о бизнесе и последних документов, если они есть, например счетов или банковских выписок. Остальное мы построим вместе.' },
          { q: 'Есть ли у вас обслуживание для русскоязычных в этом районе?', a: 'Да. Соня говорит по-русски, поэтому объяснения и ответы можно получить на этом языке.' },
        ],
      },
    },
  },
] as const satisfies readonly Area[]

export type AreaSlug = (typeof AREAS)[number]['slug']

/** Order of the "Areas served" list on Home (null = no page yet). */
export const HOME_AREA_ORDER: (AreaSlug | null)[] = [
  'accountant-or-akiva',
  'accountant-caesarea',
  'accountant-binyamina',
  'accountant-pardes-hanna-karkur',
  'accountant-zichron-yaakov',
  'accountant-hadera',
  null, // Jisr az-Zarqa: plain chip
]
