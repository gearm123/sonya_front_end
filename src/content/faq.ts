import type { Locale } from '../i18n/types'
import type { RouteId } from '../routes'

export interface FaqItem {
  id: string
  /** Optional page to link from the answer. */
  link?: RouteId
  text: Record<Locale, { q: string; a: string }>
}

export interface FaqGroup {
  id: string
  title: Record<Locale, string>
  items: FaqItem[]
}

export const FAQ_PAGE: Record<
  Locale,
  {
    metaTitle: string
    metaDescription: string
    h1: string
    intro: string
    previewTitle: string
    all: string
    learnMore: string
  }
> = {
  he: {
    metaTitle: 'שאלות נפוצות | סוניה בלקינד אטיאס, רואת חשבון באור עקיבא',
    metaDescription: 'תשובות לשאלות נפוצות על עבודה עם רואת חשבון: החזרי מס לשכירים, עוסק פטור ועוסק מורשה, פתיחת עסק והנהלת חשבונות.',
    h1: 'שאלות נפוצות — רואת חשבון',
    intro: 'ריכזנו כאן תשובות לשאלות שמגיעות אלינו הכי הרבה. לא מצאתם את שלכם? אפשר לפנות אלינו ישירות.',
    previewTitle: 'שאלות נפוצות',
    all: 'לכל השאלות',
    learnMore: 'לפרטים נוספים:',
  },
  en: {
    metaTitle: 'Frequently Asked Questions | Sonia Balkind Atias, CPA',
    metaDescription: 'Answers to common questions about working with an accountant: tax refunds for employees, exempt and authorized dealers, opening a business and bookkeeping.',
    h1: 'Frequently asked questions',
    intro: 'Here are answers to the questions we hear most often. Not finding yours? Feel free to contact us directly.',
    previewTitle: 'Frequently asked questions',
    all: 'All questions',
    learnMore: 'Learn more:',
  },
  ru: {
    metaTitle: 'Частые вопросы | Соня Балкинд Атиас, бухгалтер в Ор-Акиве',
    metaDescription: 'Ответы на частые вопросы о работе с бухгалтером: возврат налогов для наёмных работников, осек патур и осек мурша, открытие бизнеса и бухгалтерия.',
    h1: 'Частые вопросы',
    intro: 'Здесь собраны ответы на вопросы, которые нам задают чаще всего. Не нашли свой? Свяжитесь с нами напрямую.',
    previewTitle: 'Частые вопросы',
    all: 'Все вопросы',
    learnMore: 'Подробнее:',
  },
}

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: 'working-with-sonia',
    title: { he: 'העבודה עם סוניה', en: 'Working with Sonia', ru: 'Как проходит работа' },
    items: [
      {
        id: 'documents',
        text: {
          he: {
            q: 'האם צריך להגיע למשרד עם המסמכים?',
            a: 'לא. השירות ללא ניירת: שולחים את המסמכים בוואטסאפ או במייל, ואנחנו מטפלים בכל השאר. בלי לאסוף ניירות ובלי להגיע למשרד כדי למסור אותם.',
          },
          en: {
            q: 'Do I need to bring my documents to the office?',
            a: 'No. The service is paperless: send us your documents by WhatsApp or email and we take care of the rest. No piles of paper to collect and no trips to the office to hand them in.',
          },
          ru: {
            q: 'Нужно ли приезжать в офис с документами?',
            a: 'Нет. Мы работаем без бумажной волокиты: присылайте документы в WhatsApp или по электронной почте, а всё остальное мы берём на себя. Не нужно собирать бумаги и приезжать в офис, чтобы их передать.',
          },
        },
      },
      {
        id: 'first-meeting',
        link: 'book-meeting',
        text: {
          he: {
            q: 'מה קורה בפגישת ההיכרות הראשונה?',
            a: 'נשמע על העסק או על המצב שלכם, נברר מה אתם צריכים ונסביר איך אפשר לעזור ומהם הצעדים הבאים. בסוף תדעו אם וכיצד כדאי להמשיך, בלי התחייבות.',
          },
          en: {
            q: 'What happens at the first introductory meeting?',
            a: 'We hear about your business or situation, find out what you need and explain how we can help and what the next steps would be. By the end you will know whether and how to continue, with no commitment.',
          },
          ru: {
            q: 'Что происходит на первой встрече-знакомстве?',
            a: 'Мы выслушиваем о вашем бизнесе или ситуации, выясняем, что вам нужно, и объясняем, чем можем помочь и каковы следующие шаги. К концу встречи вы будете знать, стоит ли и как продолжать, — без каких-либо обязательств.',
          },
        },
      },
      {
        id: 'documents',
        text: {
          he: {
            q: 'אילו מסמכים כדאי להביא?',
            a: 'זה תלוי במה שצריך. בדרך כלל מספיקים תעודת זהות ומסמכים אחרונים, כמו תלושי שכר, חשבוניות או דפי בנק. אם משהו חסר, זה בסדר: מתחילים ממה שיש ומשלימים בהמשך.',
          },
          en: {
            q: 'Which documents should I bring?',
            a: 'It depends on what you need. Usually an ID and recent documents such as payslips, invoices or bank statements are enough. If something is missing, that is fine: we start with what you have and fill in the rest later.',
          },
          ru: {
            q: 'Какие документы стоит взять с собой?',
            a: 'Это зависит от вашей задачи. Обычно достаточно удостоверения личности и последних документов — расчётных листков, счетов или банковских выписок. Если чего-то не хватает, ничего страшного: начнём с того, что есть, а остальное дополним позже.',
          },
        },
      },
      {
        id: 'russian',
        text: {
          he: {
            q: 'אני מעדיף לדבר ברוסית. האם זה אפשרי?',
            a: 'כן, סוניה דוברת רוסית ועברית. אפשר לשוחח, לכתוב ולקבל הסברים בשפה הנוחה לכם, וגם לעבור בין השפות לפי הצורך.',
          },
          en: {
            q: 'Can I speak Russian with you?',
            a: 'Yes, Sonia speaks Russian and Hebrew. You can talk, write and receive explanations in the language that suits you, and switch between them as needed.',
          },
          ru: {
            q: 'Можно ли общаться по-русски?',
            a: 'Да, Соня говорит на русском и иврите. Общаться, переписываться и получать объяснения можно на удобном вам языке, а при необходимости переходить с одного на другой.',
          },
        },
      },
      {
        id: 'remote',
        text: {
          he: {
            q: 'האם אפשר לעבוד מרחוק, בלי להגיע למשרד?',
            a: 'ברוב המקרים כן. שיחות בטלפון או בווידאו, מסמכים בדואר אלקטרוני או בוואטסאפ, והגשת הדיווחים בצורה דיגיטלית. ואם תרצו להיפגש, המשרד באור עקיבא תמיד פתוח לפגישה.',
          },
          en: {
            q: 'Can I work with you remotely, without visiting the office?',
            a: 'In most cases, yes: phone or video calls, documents by email or WhatsApp, and reports filed digitally. And if you would like to meet, the office in Or Akiva is always open for a meeting.',
          },
          ru: {
            q: 'Можно ли работать дистанционно, не приезжая в офис?',
            a: 'В большинстве случаев да: звонки или видеосвязь, документы по почте или в WhatsApp, отчёты подаются в электронном виде. А если захотите встретиться, офис в Ор-Акиве всегда открыт для встречи.',
          },
        },
      },
    ],
  },
  {
    id: 'employees',
    title: { he: 'לשכירים', en: 'For employees', ru: 'Для наёмных работников' },
    items: [
      {
        id: 'refund-entitled',
        link: 'service-tax-refunds',
        text: {
          he: {
            q: 'איך אדע אם מגיע לי החזר מס?',
            a: 'אי אפשר לדעת בלי לבדוק את הנתונים, אבל יש מצבים נפוצים: החלפת עבודה במהלך השנה, כמה מעסיקים, תקופה בלי עבודה או נקודות זיכוי שלא נוצלו. בדיקה ראשונית תגיד אם יש טעם להגיש בקשה.',
          },
          en: {
            q: 'How do I know if I am entitled to a tax refund?',
            a: 'You cannot know without checking the data, but some situations are common: changing jobs during the year, several employers, a period without work or unused tax credit points. A first check will tell you whether a request is worthwhile.',
          },
          ru: {
            q: 'Как понять, положен ли мне возврат налога?',
            a: 'Без проверки данных этого не узнать, но есть типичные ситуации: смена работы в течение года, несколько работодателей, период без работы или неиспользованные баллы зикуй. Первичная проверка покажет, есть ли смысл подавать заявление.',
          },
        },
      },
      {
        id: 'how-far-back',
        text: {
          he: {
            q: 'כמה שנים אחורה אפשר לבקש החזר?',
            a: 'בדרך כלל עד שש שנות מס קודמות. כל שנה נבחנת בנפרד, ולכן עדיף לא לדחות את הבדיקה.',
          },
          en: {
            q: 'How many years back can I ask for a refund?',
            a: 'Usually up to 6 previous tax years. Each year is examined separately, so it is better not to put the check off.',
          },
          ru: {
            q: 'За сколько лет можно запросить возврат?',
            a: 'Обычно за период до шести прошедших налоговых лет. Каждый год рассматривается отдельно, поэтому проверку лучше не откладывать.',
          },
        },
      },
      {
        id: 'two-jobs',
        link: 'service-tax-refunds',
        text: {
          he: {
            q: 'עבדתי בשני מקומות במקביל. מה זה תיאום מס ולמה זה חשוב?',
            a: 'כשיש כמה מעסיקים, כל אחד מנכה מס כאילו הוא היחיד, ולפעמים זה גורם לניכוי יתר או חסר. תיאום מס מגדיר מראש איך לחלק את ההטבות בין המעסיקים, וכך מצמצם הפתעות בסוף השנה.',
          },
          en: {
            q: 'I worked two jobs at once. What is tax coordination and why does it matter?',
            a: 'With several employers, each one withholds tax as if it were the only one, which can sometimes cause too much or too little to be deducted. Tax coordination sets in advance how to divide the benefits between employers, reducing surprises at year-end.',
          },
          ru: {
            q: 'Я работал в двух местах одновременно. Что такое координация налогов и зачем она нужна?',
            a: 'Когда работодателей несколько, каждый удерживает налог так, будто он единственный, и иногда это приводит к излишним или недостаточным удержаниям. Координация заранее определяет, как распределить льготы между работодателями, и уменьшает сюрпризы в конце года.',
          },
        },
      },
      {
        id: 'employee-return',
        link: 'service-annual-reports',
        text: {
          he: {
            q: 'האם שכיר צריך להגיש דוח שנתי?',
            a: 'לא תמיד. החובה תלויה בהכנסות ובנסיבות, למשל הכנסה נוספת מעבר למשכורת. נבדוק מה חל עליכם, ואם אין חובה, נאמר זאת ישירות.',
          },
          en: {
            q: 'Does an employee have to file an annual return?',
            a: 'Not always. The obligation depends on your income and circumstances, for example additional income beyond your salary. We will check what applies to you, and if you do not have to file, we will say so plainly.',
          },
          ru: {
            q: 'Обязан ли наёмный работник подавать годовой отчёт?',
            a: 'Не всегда. Обязанность зависит от доходов и обстоятельств, например от дополнительного дохода помимо зарплаты. Мы проверим, что относится к вам, и если подавать отчёт не нужно, скажем об этом прямо.',
          },
        },
      },
    ],
  },
  {
    id: 'businesses',
    title: { he: 'לעסקים', en: 'For businesses', ru: 'Для бизнеса' },
    items: [
      {
        id: 'exempt-vs-licensed',
        link: 'service-business-consulting',
        text: {
          he: {
            q: 'מה ההבדל בין עוסק פטור לעוסק מורשה?',
            a: 'עוסק מורשה גובה מע״מ מלקוחותיו ומדווח עליו, ויכול גם לקזז מע״מ על הוצאות. עוסק פטור אינו גובה מע״מ ולכן גם אינו מקזז. איזה מסלול מתאים תלוי בסוג העסק ובסוג הלקוחות.',
          },
          en: {
            q: 'What is the difference between an exempt dealer and an authorized dealer?',
            a: 'An authorized dealer charges VAT to customers and reports it, and can also offset VAT on expenses. An exempt dealer does not charge VAT and therefore does not offset it either. Which route fits depends on the type of business and its customers.',
          },
          ru: {
            q: 'Чем осек патур отличается от осек мурша?',
            a: 'Осек мурша взимает НДС с клиентов и отчитывается по нему, а также может засчитывать НДС с расходов. Осек патур НДС не взимает, а значит, и не засчитывает. Что подойдёт, зависит от вида бизнеса и клиентов.',
          },
        },
      },
      {
        id: 'open-file',
        link: 'service-business-consulting',
        text: {
          he: {
            q: 'איך פותחים תיק עסק?',
            a: 'רושמים את העסק ברשות המסים ובביטוח הלאומי ובוחרים סוג עוסק. אנחנו עוזרים למלא את הטפסים ולהתחיל נכון, וגם מסבירים איך מתנהלים בהמשך מול הרשויות.',
          },
          en: {
            q: 'How do I open a business file?',
            a: 'You register the business with the Tax Authority and National Insurance and choose a dealer type. We help fill in the forms and start off correctly, and explain how to deal with the authorities afterwards.',
          },
          ru: {
            q: 'Как открыть дело для бизнеса?',
            a: 'Бизнес регистрируют в налоговом управлении и в Битуах Леуми и выбирают тип статуса. Мы помогаем заполнить формы и начать правильно, а также объясняем, как дальше общаться с органами.',
          },
        },
      },
      {
        id: 'bookkeeping-includes',
        link: 'service-bookkeeping',
        text: {
          he: {
            q: 'מה כוללת הנהלת חשבונות שוטפת?',
            a: 'רישום הכנסות והוצאות, התאמות בנק, דיווחים תקופתיים לרשויות, דוחות על מצב העסק והכנת הספרים לדוח השנתי. ההיקף המדויק נקבע לפי סוג העסק.',
          },
          en: {
            q: 'What does ongoing bookkeeping include?',
            a: 'Recording income and expenses, bank reconciliations, periodic reports to the authorities, reports on how the business is doing and preparing the books for the annual return. The exact scope depends on the type of business.',
          },
          ru: {
            q: 'Что входит в текущую бухгалтерию?',
            a: 'Учёт доходов и расходов, сверка с банком, периодическая отчётность перед органами, отчёты о состоянии бизнеса и подготовка данных к годовому отчёту. Точный объём зависит от вида бизнеса.',
          },
        },
      },
      {
        id: 'how-often',
        text: {
          he: {
            q: 'באיזו תדירות צריך להעביר מסמכים?',
            a: 'בדרך כלל במועד קבוע שמסכימים עליו מראש, כדי שהספרים יהיו מעודכנים. העברה בזמן מקלה על הדיווחים ומונעת הצטברות של ניירת.',
          },
          en: {
            q: 'How often do I need to send documents?',
            a: 'Usually on a regular schedule agreed in advance, so that the books stay up to date. Sending on time makes reporting easier and stops paperwork from piling up.',
          },
          ru: {
            q: 'Как часто нужно передавать документы?',
            a: 'Обычно по регулярному графику, о котором договариваются заранее, чтобы учёт всегда был актуальным. Своевременная передача облегчает отчётность и не даёт бумагам накапливаться.',
          },
        },
      },
    ],
  },
]

/** Ids shown in the Home preview, in order. */
export const HOME_FAQ_IDS = ['first-meeting', 'russian', 'refund-entitled', 'exempt-vs-licensed']
