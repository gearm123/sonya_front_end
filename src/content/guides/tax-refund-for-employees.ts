import type { Guide } from './types'

export const taxRefundForEmployees: Guide = {
  slug: 'tax-refund-for-employees',
  updated: '2026-12-15',
  related: ['service-tax-refunds'],
  content: {
    he: {
      metaTitle: 'החזר מס לשכירים: מי זכאי ואיך מבקשים | סוניה בלקינד אטיאס',
      metaDescription:
        'מדריך להחזר מס לשכירים: באילו מצבים מגיע החזר, אילו מסמכים צריך, כמה שנים אחורה אפשר לבקש ומה ההבדל בין החזר מס לתיאום מס.',
      h1: 'החזר מס לשכירים — מי זכאי ואיך מבקשים',
      excerpt: 'באילו מצבים שכירים משלמים מס ביתר, אילו מסמכים צריך ואיך נראה התהליך עד להחלטה.',
      intro:
        'שכירים רבים משלמים מס גבוה מהנדרש בלי לדעת על כך. המעסיק מנכה מס מהמשכורת לפי הנתונים שיש לו, אבל הוא לא תמיד רואה את התמונה המלאה של השנה שלכם. במדריך הזה נסביר בשפה פשוטה מתי אפשר לקבל החזר מס, מה כדאי להכין ואיך עובד התהליך.',
      sections: [
        {
          h2: 'איך נוצר מצב של מס ששולם ביתר',
          paragraphs: [
            'במהלך השנה המעסיק מנכה מס במקור, לפי חישוב שמניח שההכנסה והמצב האישי שלכם יישארו כפי שהם. בפועל החיים משתנים: מחליפים עבודה, עובדים רק חלק מהשנה, מתחילים ללמוד או שמשתנה המצב המשפחתי. בסוף השנה מתברר שהמס שנוכה גבוה מהמס שהיה צריך להיות משולם, וההפרש הוא כסף שמגיע לכם בחזרה.',
            'החזר מס אינו הטבה מיוחדת אלא תיקון. רשות המסים מחשבת את המס מחדש לפי הנתונים המלאים של השנה, ומחזירה את ההפרש כשיש כזה.',
          ],
        },
        {
          h2: 'מצבים נפוצים שבהם כדאי לבדוק',
          paragraphs: ['אין רשימה סגורה, אבל אלה המצבים שבהם החזרי מס מתגלים לעיתים קרובות:'],
          bullets: [
            'החלפת מקום עבודה במהלך השנה',
            'עבודה אצל כמה מעסיקים במקביל',
            'תקופה בלי עבודה, למשל בין שתי עבודות',
            'עבודה רק בחלק מהשנה, כמו בתחילת עבודה או ביציאה לפנסיה',
            'נקודות זיכוי שלא נוצלו, למשל בעקבות לידת ילד, שינוי במצב המשפחתי או לימודים',
            'הפקדות לקופות מסוימות שמזכות בהטבות מס',
            'עלייה לישראל או חזרה אליה במהלך השנה',
          ],
        },
        {
          h2: 'אילו מסמכים צריך',
          paragraphs: ['ההכנה פשוטה יותר כשיש את המסמכים הבסיסיים בהישג יד. בדרך כלל מדובר ברשימה הבאה:'],
          bullets: [
            'טופס 106 מכל מעסיק, שמסכם את השכר ואת המס שנוכה במהלך השנה',
            'אישורים על הפקדות וזכויות, אם יש כאלה',
            'תעודת זהות ופרטי חשבון בנק להעברת ההחזר',
            'אישורים על שינויים בחיים, כמו תעודת לימודים או אישור על מצב משפחתי',
            'אם הייתה תקופה בלי עבודה, אישור על דמי אבטלה או מסמך דומה',
          ],
          after: ['אם חלק מהמסמכים חסרים, אל תעצרו. אפשר להתחיל ממה שיש ולהשלים את השאר תוך כדי.'],
        },
        {
          h2: 'כמה שנים אחורה אפשר לבקש',
          paragraphs: [
            'בדרך כלל אפשר להגיש בקשה להחזר מס עבור עד שש שנות מס קודמות. כל שנה נבחנת בנפרד, ולכן ייתכן שיגיע החזר על שנה אחת ולא על אחרת.',
            'מי שחושב שאולי שילם ביתר בשנים האחרונות כדאי שיבדוק בהקדם, כדי לא לאבד שנים שאפשר היה לתבוע.',
          ],
        },
        {
          h2: 'החזר מס מול תיאום מס',
          paragraphs: [
            'החזר מס מתייחס לשנה שכבר הסתיימה. תיאום מס, לעומת זאת, נועד לתקן את ניכוי המס במהלך השנה עצמה, כשיש כמה מעסיקים או הכנסה לא קבועה. תיאום נכון יכול למנוע מראש את הצורך בהחזר, ולכן שניהם חלק מאותה תמונה: מטרתם שהמס שמשולם יתאים להכנסה האמיתית שלכם.',
          ],
        },
        {
          h2: 'איך נראה התהליך',
          bullets: [
            'בדיקה ראשונית של הנתונים: שנות העבודה, המעסיקים והשינויים בחיים',
            'איסוף המסמכים הדרושים',
            'הכנת הבקשה והגשתה לרשות המסים',
            'מענה לפניות של הרשות, אם יש',
            'קבלת ההחלטה, ואם הבקשה אושרה, קבלת ההחזר',
          ],
          after: [
            'משך הטיפול משתנה ואינו בשליטתנו, אבל בקשה מסודרת ומדויקת מקצרת חזרות ומונעת דחייה בגלל מסמך חסר.',
          ],
        },
        {
          h2: 'טעויות נפוצות שכדאי להימנע מהן',
          paragraphs: [
            'טעות נפוצה היא להניח שאם המעסיק כבר ניכה מס, הכול מסודר. טעות אחרת היא לדחות את הבדיקה משום שהסכום נראה קטן, בעוד שכמה שנים יחד עשויות להצטבר. גם הגשת בקשה בלי מסמכים מסודרים עלולה לגרור פניות חוזרות מהרשות ולהאריך את הטיפול. בדיקה מסודרת ומוקדמת חוסכת את כל אלה, ומאפשרת לדעת בבירור אם יש על מה לתבוע.',
          ],
        },
        {
          h2: 'למי כדאי לפנות',
          paragraphs: [
            'אפשר לנסות לבדוק לבד, אבל רואת חשבון יודעת אילו נתונים לחפש ואיך להציג אותם, ובעיקר יודעת לומר מתי אין טעם להגיש בקשה. כך לא מבזבזים זמן על בקשה שלא תניב החזר, ולא מוותרים על כסף שמגיע לכם.',
          ],
        },
      ],
      faqs: [
        {
          q: 'כמה זמן לוקח לקבל החזר מס?',
          a: 'משך הטיפול משתנה ותלוי ברשות המסים ובשלמות המסמכים. מסמכים מסודרים ובקשה מדויקת מקצרים את התהליך, אבל אי אפשר להבטיח מועד.',
        },
        {
          q: 'האם כדאי לבדוק גם אם אני לא חושב שמגיע לי?',
          a: 'כן, כי הרבה אנשים לא יודעים שמגיע להם. בדיקה ראשונית פשוטה, ואם אין זכאות נאמר זאת ישירות ולא נגיש בקשה מיותרת.',
        },
        {
          q: 'מה אם איבדתי טפסי 106 משנים קודמות?',
          a: 'בדרך כלל אפשר לבקש אותם מהמעסיק, ובמקרים מסוימים נתוני השכר זמינים גם דרך רשות המסים. נבדוק איזו דרך מתאימה למקרה שלכם.',
        },
      ],
    },
    en: {
      metaTitle: 'Tax Refunds for Employees: Who Is Eligible and How to Ask | Sonia Balkind Attias, CPA',
      metaDescription:
        'A guide to tax refunds for employees in Israel: when a refund is due, which documents you need, how far back you can claim and how a refund differs from tax coordination.',
      h1: 'Tax Refunds for Employees: Who Is Eligible and How to Ask',
      excerpt: 'When employees overpay tax, which documents are needed and how the process works until a decision.',
      intro:
        'Many employees pay more tax than they should without knowing it. Your employer withholds tax from your salary based on the data it has, but it does not always see the full picture of your year. This guide explains in plain language when a tax refund is possible, what to prepare and how the process works.',
      sections: [
        {
          h2: 'How overpaid tax happens',
          paragraphs: [
            'During the year your employer withholds tax at source, using a calculation that assumes your income and personal situation will stay as they are. In reality life changes: you switch jobs, work only part of the year, start studying or your family situation changes. At year-end it turns out that more tax was withheld than should have been paid, and the difference is money owed back to you.',
            'A refund is not a special benefit but a correction. The Tax Authority recalculates the tax based on the full data of the year and returns the difference when there is one.',
          ],
        },
        {
          h2: 'Common situations worth checking',
          paragraphs: ['There is no closed list, but these are the situations in which refunds often turn up:'],
          bullets: [
            'Changing jobs during the year',
            'Working for several employers at once',
            'A period without work, for example between two jobs',
            'Working only part of the year, such as at the start of a job or on retirement',
            'Unused tax credit points, for example after the birth of a child, a change in family status or studies',
            'Deposits into certain funds that qualify for tax benefits',
            'Immigrating to Israel or returning to it during the year',
          ],
        },
        {
          h2: 'Which documents you need',
          paragraphs: ['Preparation is easier when you have the basic documents at hand. Usually the list is:'],
          bullets: [
            'Form 106 from each employer, summarizing pay and tax withheld during the year',
            'Confirmations of deposits and entitlements, if any',
            'An ID and bank account details for the refund transfer',
            'Confirmations of life changes, such as a study certificate or proof of family status',
            'If there was a period without work, a confirmation of unemployment benefits or a similar document',
          ],
          after: ['If some documents are missing, do not stop. We can start with what you have and complete the rest along the way.'],
        },
        {
          h2: 'How many years back you can claim',
          paragraphs: [
            'You can usually file a refund request for up to 6 previous tax years. Each year is examined separately, so a refund may come for one year and not for another.',
            'If you think you may have overpaid in recent years, it is best to check soon, so you do not lose years that could have been claimed.',
          ],
        },
        {
          h2: 'Tax refund versus tax coordination',
          paragraphs: [
            'A tax refund deals with a year that has already ended. Tax coordination, on the other hand, corrects the tax withholding during the year itself, when you have several employers or irregular income. Proper coordination can prevent the need for a refund in the first place, so both are part of the same picture: making the tax paid match your real income.',
          ],
        },
        {
          h2: 'What the process looks like',
          bullets: [
            'An initial check of the data: working years, employers and life changes',
            'Collecting the required documents',
            'Preparing the request and filing it with the Tax Authority',
            'Answering the authority’s queries, if any',
            'Receiving the decision and, if approved, the refund',
          ],
          after: [
            'Processing time varies and is not in our hands, but an orderly, accurate request shortens repeat rounds and avoids rejection for a missing document.',
          ],
        },
        {
          h2: 'Common mistakes to avoid',
          paragraphs: [
            'A common mistake is to assume that if the employer has already withheld tax, everything is in order. Another is to postpone the check because the amount seems small, when several years together can add up. Filing a request without orderly documents can also lead to repeated queries from the authority and a longer process. An orderly, early check avoids all of this and lets you know clearly whether there is anything to claim.',
          ],
        },
        {
          h2: 'Who to turn to',
          paragraphs: [
            'You can try to check on your own, but an accountant knows which data to look for and how to present it, and above all can tell you when a request is not worth filing. That way you do not waste time on a request that will not produce a refund, and you do not give up money that is yours.',
          ],
        },
      ],
      faqs: [
        {
          q: 'How long does it take to get a tax refund?',
          a: 'Processing time varies and depends on the Tax Authority and on how complete the documents are. Orderly documents and an accurate request shorten the process, but a date cannot be promised.',
        },
        {
          q: 'Is it worth checking even if I do not think I am owed anything?',
          a: 'Yes, because many people do not know they are owed a refund. A first check is simple, and if you are not eligible we will say so plainly instead of filing an unnecessary request.',
        },
        {
          q: 'What if I lost my Form 106 from earlier years?',
          a: 'You can usually ask your employer for it, and in some cases the pay data is also available through the Tax Authority. We will check which route fits your case.',
        },
      ],
    },
    ru: {
      metaTitle: 'Возврат налога для наёмных работников: кому положен и как оформить | Соня Балкинд Аттиас',
      metaDescription:
        'Руководство по возврату подоходного налога в Израиле для наёмных работников: в каких случаях он положен, какие нужны документы, за сколько лет можно запросить и чем возврат отличается от координации налогов.',
      h1: 'Возврат подоходного налога для наёмных работников: кому положен и как его оформить',
      excerpt: 'В каких случаях наёмные работники переплачивают налог, какие нужны документы и как проходит процесс до решения.',
      intro:
        'Многие наёмные работники платят больше налога, чем нужно, и даже не догадываются об этом. Работодатель удерживает налог из зарплаты по тем данным, которые у него есть, но не всегда видит полную картину вашего года. В этом руководстве простым языком объясняем, когда возможен возврат налога, что стоит подготовить и как всё происходит.',
      sections: [
        {
          h2: 'Откуда берётся переплата',
          paragraphs: [
            'В течение года работодатель удерживает налог у источника по расчёту, который исходит из того, что ваш доход и личная ситуация останутся прежними. Но жизнь меняется: вы меняете работу, работаете только часть года, начинаете учиться или у вас меняется семейное положение. К концу года выясняется, что удержано больше, чем следовало заплатить, и разница — это деньги, которые вам должны вернуть.',
            'Возврат — это не особая льгота, а исправление. Налоговое управление пересчитывает налог по полным данным за год и возвращает разницу, если она есть.',
          ],
        },
        {
          h2: 'Типичные ситуации, когда стоит проверить',
          paragraphs: ['Закрытого списка нет, но чаще всего возврат обнаруживается в таких случаях:'],
          bullets: [
            'Смена места работы в течение года',
            'Работа у нескольких работодателей одновременно',
            'Период без работы, например между двумя местами',
            'Работа лишь часть года, например в начале трудовой деятельности или при выходе на пенсию',
            'Неиспользованные баллы зикуй — после рождения ребёнка, при смене семейного положения или во время учёбы',
            'Взносы в определённые фонды, дающие налоговые льготы',
            'Репатриация в Израиль или возвращение в страну в течение года',
          ],
        },
        {
          h2: 'Какие нужны документы',
          paragraphs: ['Подготовка проходит проще, если основные документы под рукой. Обычно это такой набор:'],
          bullets: [
            'Форма 106 от каждого работодателя — в ней суммированы зарплата и удержанный за год налог',
            'Справки о взносах и правах, если они есть',
            'Удостоверение личности и реквизиты банковского счёта для перевода возврата',
            'Подтверждения изменений в жизни — например, справка об учёбе или документ о семейном положении',
            'Если был период без работы — справка о пособии по безработице или аналогичный документ',
          ],
          after: ['Если каких-то документов не хватает, не останавливайтесь. Можно начать с того, что есть, а остальное дополнить по ходу.'],
        },
        {
          h2: 'За сколько лет можно запросить возврат',
          paragraphs: [
            'Как правило, заявление на возврат налога можно подать за период до шести прошедших налоговых лет. Каждый год рассматривается отдельно, поэтому за один год возврат может быть, а за другой — нет.',
            'Если вы думаете, что могли переплатить в последние годы, лучше проверить как можно скорее, чтобы не потерять годы, за которые ещё можно было подать заявление.',
          ],
        },
        {
          h2: 'Возврат налога и координация налогов',
          paragraphs: [
            'Возврат налога относится к году, который уже закончился. Координация налогов, напротив, исправляет удержания в течение самого года — когда у вас несколько работодателей или нерегулярный доход. Правильная координация может заранее избавить от необходимости возвращать налог, поэтому обе процедуры — части одной картины: платить налог в соответствии с вашим реальным доходом.',
          ],
        },
        {
          h2: 'Как проходит процесс',
          bullets: [
            'Первичная проверка данных: годы работы, работодатели и изменения в жизни',
            'Сбор необходимых документов',
            'Подготовка заявления и подача в налоговое управление',
            'Ответы на запросы налогового управления, если они будут',
            'Получение решения и, если заявление одобрено, возврата',
          ],
          after: [
            'Сроки рассмотрения бывают разными, и они не зависят от нас, но аккуратное и точное заявление сокращает повторные запросы и защищает от отказа из-за недостающего документа.',
          ],
        },
        {
          h2: 'Типичные ошибки, которых стоит избегать',
          paragraphs: [
            'Распространённая ошибка — считать, что если работодатель уже удержал налог, то всё в порядке. Другая — откладывать проверку из-за того, что сумма кажется небольшой, хотя за несколько лет она может накопиться. Подача заявления без упорядоченных документов тоже может повлечь повторные запросы и затянуть рассмотрение. Своевременная и аккуратная проверка позволяет избежать всего этого и ясно понять, есть ли что запрашивать.',
          ],
        },
        {
          h2: 'К кому обратиться',
          paragraphs: [
            'Можно попробовать проверить всё самостоятельно, но бухгалтер знает, какие данные искать и как их оформить, а главное — может сказать, когда подавать заявление не имеет смысла. Так вы не тратите время на заявление, которое не принесёт возврата, и не отказываетесь от денег, которые вам причитаются.',
          ],
        },
      ],
      faqs: [
        {
          q: 'Сколько времени занимает получение возврата налога?',
          a: 'Сроки бывают разными и зависят от налогового управления и от полноты документов. Аккуратные документы и точное заявление ускоряют процесс, но назвать конкретную дату нельзя.',
        },
        {
          q: 'Стоит ли проверять, если мне кажется, что мне ничего не положено?',
          a: 'Да, потому что многие просто не знают, что им положен возврат. Первичная проверка проста, а если права на возврат нет, мы скажем об этом прямо и не будем подавать ненужное заявление.',
        },
        {
          q: 'Что делать, если я потерял формы 106 за прошлые годы?',
          a: 'Обычно их можно запросить у работодателя, а в ряде случаев данные о зарплате доступны и через налоговое управление. Мы посмотрим, какой путь подходит в вашем случае.',
        },
      ],
    },
  },
}
