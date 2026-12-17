import type { Locale } from '../i18n/types'

export interface LegalSection {
  title: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface PagesText {
  about: {
    metaTitle: string
    metaDescription: string
    h1: string
    bioTitle: string
    approachTitle: string
    approach: { title: string; text: string }[]
    licenseTitle: string
    licenseText: string // {license}
    certificatesLink: string
    qualificationsTitle: string
    portraitAlt: string
  }
  certificates: {
    metaTitle: string
    metaDescription: string
    h1: string
    intro: string
    placeholderNote: string
    items: string[]
  }
  contact: {
    metaTitle: string
    metaDescription: string
    h1: string
    intro: string
    whatsapp: string
    formTitle: string
    mapTitle: string
  }
  book: {
    metaTitle: string
    metaDescription: string
    h1: string
    intro: string
    fasterTitle: string
    fasterText: string
    meetingType: string
    meetingTypes: { office: string; phone: string; video: string }
    days: string
    dayNames: { sun: string; mon: string; tue: string; wed: string; thu: string }
    time: string
    times: { morning: string; afternoon: string }
    language: string
    languages: { he: string; ru: string; en: string }
    notes: string
  }
  form: {
    fullName: string
    phone: string
    email: string
    optional: string
    service: string
    serviceOther: string
    servicePlaceholder: string
    message: string
    submit: string
    sending: string
    required: string
    invalidEmail: string
    invalidPhone: string
    consentPre: string
    consentLink: string
    consentPost: string
    consentRequired: string
    successTitle: string
    successText: string
    errorText: string
    errorCall: string
  }
  accessibility: {
    metaTitle: string
    metaDescription: string
    h1: string
    updated: string // {date}
    coordinatorTitle: string
    coordinatorName: string
    sections: LegalSection[]
  }
  privacy: {
    metaTitle: string
    metaDescription: string
    h1: string
    sections: LegalSection[]
  }
}

// TODO(real-data): set the real date of the accessibility statement
export const ACCESSIBILITY_STATEMENT_DATE = 'DD/MM/YYYY'

export const PAGES: Record<Locale, PagesText> = {
  he: {
    about: {
      metaTitle: 'אודות סוניה בלקינד אטיאס, רואת חשבון באור עקיבא',
      metaDescription:
        'הכירו את סוניה בלקינד אטיאס, רואת חשבון מוסמכת באור עקיבא. שירות אישי, ברור וזמין בעברית וברוסית.',
      h1: 'אודות סוניה בלקינד אטיאס — רואת חשבון',
      bioTitle: 'קצת עליי',
      approachTitle: 'הגישה שלי',
      approach: [
        // TODO(real-data): review and personalize the approach text
        { title: 'שירות אישי', text: 'מדברים ישירות איתי, ולא עם מזכירה או מוקד. אני מכירה את התיק של כל לקוח.' },
        { title: 'ברור ופשוט', text: 'מסבירה בשפה פשוטה, בלי ז׳רגון, כדי שתבינו מה קורה בעסק ובדוחות שלכם.' },
        { title: 'זמינה', text: 'אפשר לפנות בטלפון או בוואטסאפ, ואני חוזרת בהקדם האפשרי.' },
        { title: 'בעברית וברוסית', text: 'שירות בשתי השפות, כך שכל אחד יכול לדבר ולהבין בשפה שהכי נוחה לו.' },
      ],
      licenseTitle: 'רואת חשבון מוסמכת',
      licenseText: 'רישיון מס׳ {license}',
      certificatesLink: 'לתעודות ולרישיונות',
      qualificationsTitle: 'השכלה וניסיון מקצועי',
      portraitAlt: 'סוניה בלקינד אטיאס, רואת חשבון',
    },
    certificates: {
      metaTitle: 'תעודות ורישיונות | סוניה בלקינד אטיאס, רואת חשבון',
      metaDescription: 'התעודות והרישיונות המקצועיים של סוניה בלקינד אטיאס, רואת חשבון מוסמכת באור עקיבא.',
      h1: 'תעודות ורישיונות',
      intro: 'כאן יופיעו התעודות והרישיונות המקצועיים של סוניה.',
      placeholderNote: 'מקום לסריקת התעודה',
      items: ['רואת חשבון מוסמכת', 'תעודת בודקת שכר', 'בוגרת קורס דירקטורים'],
    },
    contact: {
      metaTitle: 'יצירת קשר | סוניה בלקינד אטיאס, רואת חשבון באור עקיבא',
      metaDescription:
        'פרטי התקשרות, כתובת ושעות פעילות של משרד רואת חשבון באור עקיבא, וטופס ליצירת קשר. בעברית וברוסית.',
      h1: 'יצירת קשר — רואת חשבון באור עקיבא',
      intro: 'אפשר להתקשר, לשלוח הודעה בוואטסאפ או למלא את הטופס, ונחזור אליכם.',
      whatsapp: 'וואטסאפ',
      formTitle: 'שלחו לנו הודעה',
      mapTitle: 'מפת הגעה למשרד',
    },
    book: {
      metaTitle: 'קביעת פגישת היכרות | סוניה בלקינד אטיאס, רואת חשבון',
      metaDescription: 'קבעו פגישת היכרות עם סוניה בלקינד אטיאס, רואת חשבון באור עקיבא: במשרד, בטלפון או בשיחת וידאו.',
      h1: 'קביעת פגישת היכרות',
      intro:
        'הפגישה הראשונה נועדה להכיר: נשמע על העסק או על המצב שלכם, ונסביר איך אפשר לעזור. מלאו את הטופס, וסוניה תחזור אליכם בטלפון כדי לתאם מועד.',
      fasterTitle: 'מעדיפים משהו מהיר יותר?',
      fasterText: 'אפשר להתקשר או לשלוח הודעה בוואטסאפ ישירות.',
      meetingType: 'סוג הפגישה',
      meetingTypes: { office: 'במשרד', phone: 'בטלפון', video: 'בשיחת וידאו' },
      days: 'ימים מועדפים',
      dayNames: { sun: 'ראשון', mon: 'שני', tue: 'שלישי', wed: 'רביעי', thu: 'חמישי' },
      time: 'שעה מועדפת',
      times: { morning: 'בוקר', afternoon: 'אחר הצהריים' },
      language: 'שפה מועדפת',
      languages: { he: 'עברית', ru: 'רוסית', en: 'אנגלית' },
      notes: 'הערות',
    },
    form: {
      fullName: 'שם מלא',
      phone: 'טלפון',
      email: 'אימייל',
      optional: '(לא חובה)',
      service: 'נושא הפנייה',
      serviceOther: 'אחר',
      servicePlaceholder: 'בחרו נושא',
      message: 'הודעה',
      submit: 'שליחה',
      sending: 'שולח…',
      required: 'שדה חובה',
      invalidEmail: 'כתובת האימייל אינה תקינה',
      invalidPhone: 'מספר הטלפון אינו תקין',
      consentPre: 'קראתי ואני מסכים/ה ל',
      consentLink: 'מדיניות הפרטיות',
      consentPost: '',
      consentRequired: 'יש לאשר את מדיניות הפרטיות כדי לשלוח',
      successTitle: 'תודה, הפנייה התקבלה',
      successText: 'נחזור אליכם בהקדם האפשרי.',
      errorText: 'משהו השתבש בשליחה.',
      errorCall: 'אפשר להתקשר אלינו או לכתוב בוואטסאפ:',
    },
    accessibility: {
      metaTitle: 'הצהרת נגישות | סוניה בלקינד אטיאס, רואת חשבון',
      metaDescription: 'הצהרת הנגישות של האתר, בהתאם לתקן הישראלי ת״י 5568 ולהנחיות WCAG 2.0 ברמה AA.',
      h1: 'הצהרת נגישות',
      updated: 'תאריך הצהרה: {date}',
      coordinatorTitle: 'רכזת נגישות',
      coordinatorName: 'סוניה בלקינד אטיאס',
      sections: [
        {
          title: 'מחויבות לנגישות',
          paragraphs: [
            'אנו רואים חשיבות בכך שכל אדם, כולל אנשים עם מוגבלות, יוכל להשתמש באתר ולקבל מידע ושירות באופן שווה ועצמאי. האתר נבנה מתוך מטרה לעמוד בתקן הישראלי ת״י 5568 ובהנחיות WCAG 2.0 ברמה AA.',
          ],
        },
        {
          title: 'התאמות נגישות באתר',
          bullets: [
            'ניווט מלא באמצעות מקלדת, עם סימון ברור של האלמנט הפעיל',
            'מבנה כותרות הגיוני וסימון סמנטי שמתאים לקוראי מסך',
            'ניגודיות צבעים נאותה בין הטקסט לרקע',
            'טקסט חלופי לתמונות משמעותיות',
            'תמיכה מלאה בכתיבה מימין לשמאל (עברית) ובכיווניות משתנה בין השפות',
            'עיצוב רספונסיבי המתאים למחשב, לטאבלט ולנייד',
            'טפסים עם תוויות ברורות והודעות שגיאה מובנות',
          ],
        },
        {
          title: 'מגבלות ידועות',
          paragraphs: [
            'אנו פועלים לשפר את הנגישות באופן שוטף. ייתכן שחלקים מסוימים באתר או תכנים של צד שלישי, כמו מפה מוטמעת, אינם נגישים במלואם. אם נתקלתם בקושי, נשמח לעזור בדרך אחרת.',
          ],
        },
      ],
    },
    privacy: {
      metaTitle: 'מדיניות פרטיות | סוניה בלקינד אטיאס, רואת חשבון',
      metaDescription: 'איזה מידע נאסף בטפסי האתר, כיצד משתמשים בו, היכן הוא נשמר ואיך אפשר לבקש את מחיקתו.',
      h1: 'מדיניות פרטיות',
      sections: [
        {
          title: 'איזה מידע נאסף',
          paragraphs: ['כשממלאים טופס באתר (יצירת קשר או קביעת פגישה) אנחנו מקבלים את הפרטים שמסרתם:'],
          bullets: [
            'שם מלא, מספר טלפון וכתובת אימייל (אם מסרתם)',
            'הנושא שבו אתם מעוניינים והודעה חופשית',
            'בטופס קביעת פגישה: סוג הפגישה, ימים ושעות מועדפים, שפה והערות',
            'השפה שבה צפיתם באתר',
          ],
        },
        {
          title: 'למה משתמשים במידע',
          paragraphs: ['המידע משמש אך ורק כדי לחזור אליכם ולתת לכם שירות. איננו מוכרים את המידע ואיננו מעבירים אותו לצדדים שלישיים למטרות שיווק.'],
        },
        {
          title: 'איפה המידע נשמר',
          paragraphs: ['פניות מהטפסים נשמרות אצל ספק האחסון של האתר, Netlify, ונגישות לנו דרך המערכת שלו.'],
        },
        {
          title: 'מחיקת מידע',
          paragraphs: ['אפשר לבקש בכל עת לעיין במידע שמסרתם או למחוק אותו, באמצעות פנייה לכתובת האימייל שלהלן.'],
        },
      ],
    },
  },
  en: {
    about: {
      metaTitle: 'About Sonia Balkind Atias, CPA in Or Akiva',
      metaDescription:
        'Meet Sonia Balkind Atias, a certified public accountant in Or Akiva. Personal, clear and available service in Hebrew and Russian.',
      h1: 'About Sonia Balkind Atias, CPA',
      bioTitle: 'A little about me',
      approachTitle: 'My approach',
      approach: [
        { title: 'Personal service', text: 'You talk directly to me, not to a secretary or a call center. I know each client’s file.' },
        { title: 'Clear and simple', text: 'I explain in plain language, without jargon, so you understand what is happening in your business and your reports.' },
        { title: 'Available', text: 'You can reach me by phone or WhatsApp, and I get back to you as soon as I can.' },
        { title: 'In Hebrew and Russian', text: 'Service in both languages, so everyone can speak and understand in the language that suits them best.' },
      ],
      licenseTitle: 'Licensed CPA',
      licenseText: 'License no. {license}',
      certificatesLink: 'View certificates and licenses',
      qualificationsTitle: 'Qualifications & experience',
      portraitAlt: 'Sonia Balkind Atias, CPA',
    },
    certificates: {
      metaTitle: 'Certificates and Licenses | Sonia Balkind Atias, CPA',
      metaDescription: 'The professional certificates and licenses of Sonia Balkind Atias, a certified public accountant in Or Akiva.',
      h1: 'Certificates and licenses',
      intro: 'Sonia’s professional certificates and licenses will appear here.',
      placeholderNote: 'Space for the scanned certificate',
      items: ['Certified Public Accountant', 'Payroll auditor certificate', 'Directors course graduate'],
    },
    contact: {
      metaTitle: 'Contact | Sonia Balkind Atias, CPA in Or Akiva',
      metaDescription:
        'Contact details, address and opening hours of an accounting practice in Or Akiva, plus a contact form. In Hebrew and Russian.',
      h1: 'Contact — Certified Public Accountant in Or Akiva',
      intro: 'Call, message us on WhatsApp or fill in the form, and we will get back to you.',
      whatsapp: 'WhatsApp',
      formTitle: 'Send us a message',
      mapTitle: 'Map showing how to reach the office',
    },
    book: {
      metaTitle: 'Book an Introductory Meeting | Sonia Balkind Atias, CPA',
      metaDescription: 'Book an introductory meeting with Sonia Balkind Atias, CPA in Or Akiva: at the office, by phone or by video call.',
      h1: 'Book an introductory meeting',
      intro:
        'The first meeting is for getting to know each other: we hear about your business or situation and explain how we can help. Fill in the form and Sonia will call you back to confirm a time.',
      fasterTitle: 'Prefer something faster?',
      fasterText: 'You can call or message us on WhatsApp directly.',
      meetingType: 'Meeting type',
      meetingTypes: { office: 'At the office', phone: 'By phone', video: 'Video call' },
      days: 'Preferred days',
      dayNames: { sun: 'Sunday', mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday' },
      time: 'Preferred time',
      times: { morning: 'Morning', afternoon: 'Afternoon' },
      language: 'Preferred language',
      languages: { he: 'Hebrew', ru: 'Russian', en: 'English' },
      notes: 'Notes',
    },
    form: {
      fullName: 'Full name',
      phone: 'Phone',
      email: 'Email',
      optional: '(optional)',
      service: 'Subject',
      serviceOther: 'Other',
      servicePlaceholder: 'Choose a subject',
      message: 'Message',
      submit: 'Send',
      sending: 'Sending…',
      required: 'This field is required',
      invalidEmail: 'Please enter a valid email address',
      invalidPhone: 'Please enter a valid phone number',
      consentPre: 'I agree to the ',
      consentLink: 'privacy policy',
      consentPost: '',
      consentRequired: 'Please agree to the privacy policy to send',
      successTitle: 'Thank you, we received your request',
      successText: 'We will get back to you as soon as we can.',
      errorText: 'Something went wrong while sending.',
      errorCall: 'Please call us or message us on WhatsApp:',
    },
    accessibility: {
      metaTitle: 'Accessibility Statement | Sonia Balkind Atias, CPA',
      metaDescription: 'The accessibility statement of this website, based on Israeli Standard 5568 and WCAG 2.0 level AA.',
      h1: 'Accessibility statement',
      updated: 'Statement date: {date}',
      coordinatorTitle: 'Accessibility coordinator',
      coordinatorName: 'Sonia Balkind Atias',
      sections: [
        {
          title: 'Our commitment',
          paragraphs: [
            'We believe everyone, including people with disabilities, should be able to use this website and receive information and service equally and independently. The site was built to meet Israeli Standard 5568 and WCAG 2.0 level AA.',
          ],
        },
        {
          title: 'Accessibility features of the site',
          bullets: [
            'Full keyboard navigation with a clearly visible focus indicator',
            'A logical heading structure and semantic markup suited to screen readers',
            'Adequate color contrast between text and background',
            'Alternative text for meaningful images',
            'Full right-to-left support for Hebrew, with direction switching between languages',
            'A responsive design that works on desktop, tablet and mobile',
            'Forms with clear labels and understandable error messages',
          ],
        },
        {
          title: 'Known limitations',
          paragraphs: [
            'We keep working to improve accessibility. Some parts of the site, or third-party content such as the embedded map, may not be fully accessible. If you run into difficulty, we will gladly help you in another way.',
          ],
        },
      ],
    },
    privacy: {
      metaTitle: 'Privacy Policy | Sonia Balkind Atias, CPA',
      metaDescription: 'What information the website forms collect, how it is used, and how to ask for its deletion.',
      h1: 'Privacy policy',
      sections: [
        {
          title: 'What we collect',
          paragraphs: ['When you fill in a form on this site (contact or booking), we receive the details you give us:'],
          bullets: [
            'Full name, phone number and email address (if provided)',
            'The subject you are interested in and a free-text message',
            'On the booking form: meeting type, preferred days and time, language and notes',
            'The language in which you viewed the site',
          ],
        },
        {
          title: 'How we use it',
          paragraphs: ['The information is used only to reply to you and to provide service. We do not sell it and do not pass it to third parties for marketing.'],
        },
        {
          title: 'Where it is stored',
          paragraphs: ['Form submissions are stored with the site’s hosting provider, Netlify, and are accessible to us through its system.'],
        },
        {
          title: 'Deleting your information',
          paragraphs: ['You may ask at any time to see or delete the information you sent us, by writing to the email address below.'],
        },
      ],
    },
  },
  ru: {
    about: {
      metaTitle: 'О Соне Балкинд Атиас — бухгалтер-аудитор в Ор-Акиве',
      metaDescription:
        'Познакомьтесь с Соней Балкинд Атиас, бухгалтером-аудитором (CPA) в Ор-Акиве. Личное, понятное и доступное обслуживание на иврите и русском.',
      h1: 'О Соне Балкинд Атиас — бухгалтер-аудитор',
      bioTitle: 'Немного обо мне',
      approachTitle: 'Мой подход',
      approach: [
        { title: 'Личное обслуживание', text: 'Вы общаетесь напрямую со мной, а не с секретарём или колл-центром. Я знаю дело каждого клиента.' },
        { title: 'Понятно и просто', text: 'Объясняю простым языком, без лишних терминов, чтобы вы понимали, что происходит в вашем бизнесе и отчётах.' },
        { title: 'На связи', text: 'Мне можно позвонить или написать в WhatsApp — я отвечу, как только смогу.' },
        { title: 'На русском и иврите', text: 'Работаю на обоих языках, чтобы каждый мог говорить и понимать на том, который ему удобнее.' },
      ],
      licenseTitle: 'Лицензированный CPA',
      licenseText: 'Лицензия № {license}',
      certificatesLink: 'Сертификаты и лицензии',
      qualificationsTitle: 'Квалификация и опыт',
      portraitAlt: 'Соня Балкинд-Атиас, бухгалтер-аудитор',
    },
    certificates: {
      metaTitle: 'Сертификаты и лицензии | Соня Балкинд Атиас, CPA',
      metaDescription: 'Профессиональные сертификаты и лицензии Сони Балкинд Атиас, бухгалтера-аудитора в Ор-Акиве.',
      h1: 'Сертификаты и лицензии',
      intro: 'Здесь будут размещены профессиональные сертификаты и лицензии Сони.',
      placeholderNote: 'Место для скана документа',
      items: ['Бухгалтер-аудитор (CPA)', 'Удостоверение аудитора по заработной плате', 'Выпускница курса директоров'],
    },
    contact: {
      metaTitle: 'Контакты | Соня Балкинд Атиас, бухгалтер в Ор-Акиве',
      metaDescription:
        'Телефоны, адрес и часы работы бухгалтерского офиса в Ор-Акиве, а также форма обратной связи. На русском и иврите.',
      h1: 'Контакты — бухгалтер-аудитор в Ор-Акиве',
      intro: 'Позвоните, напишите в WhatsApp или заполните форму — мы свяжемся с вами.',
      whatsapp: 'WhatsApp',
      formTitle: 'Напишите нам',
      mapTitle: 'Карта проезда к офису',
    },
    book: {
      metaTitle: 'Записаться на ознакомительную встречу | Соня Балкинд Атиас, CPA',
      metaDescription: 'Запишитесь на ознакомительную встречу с Соней Балкинд Атиас, бухгалтером-аудитором в Ор-Акиве: в офисе, по телефону или по видеосвязи.',
      h1: 'Записаться на ознакомительную встречу',
      intro:
        'Первая встреча нужна, чтобы познакомиться: мы выслушаем о вашем бизнесе или ситуации и объясним, чем можем помочь. Заполните форму, и Соня перезвонит вам, чтобы согласовать время.',
      fasterTitle: 'Хотите быстрее?',
      fasterText: 'Можно позвонить или написать в WhatsApp напрямую.',
      meetingType: 'Формат встречи',
      meetingTypes: { office: 'В офисе', phone: 'По телефону', video: 'По видеосвязи' },
      days: 'Удобные дни',
      dayNames: { sun: 'Воскресенье', mon: 'Понедельник', tue: 'Вторник', wed: 'Среда', thu: 'Четверг' },
      time: 'Удобное время',
      times: { morning: 'Утром', afternoon: 'Во второй половине дня' },
      language: 'Язык общения',
      languages: { he: 'Иврит', ru: 'Русский', en: 'Английский' },
      notes: 'Комментарий',
    },
    form: {
      fullName: 'Имя и фамилия',
      phone: 'Телефон',
      email: 'Эл. почта',
      optional: '(необязательно)',
      service: 'Тема обращения',
      serviceOther: 'Другое',
      servicePlaceholder: 'Выберите тему',
      message: 'Сообщение',
      submit: 'Отправить',
      sending: 'Отправка…',
      required: 'Обязательное поле',
      invalidEmail: 'Введите корректный адрес эл. почты',
      invalidPhone: 'Введите корректный номер телефона',
      consentPre: 'Я согласен(на) с ',
      consentLink: 'политикой конфиденциальности',
      consentPost: '',
      consentRequired: 'Чтобы отправить форму, согласитесь с политикой конфиденциальности',
      successTitle: 'Спасибо, ваше обращение получено',
      successText: 'Мы свяжемся с вами в ближайшее время.',
      errorText: 'При отправке произошла ошибка.',
      errorCall: 'Позвоните нам или напишите в WhatsApp:',
    },
    accessibility: {
      metaTitle: 'Заявление о доступности | Соня Балкинд Атиас, CPA',
      metaDescription: 'Заявление о доступности сайта на основе израильского стандарта 5568 и рекомендаций WCAG 2.0 уровня AA.',
      h1: 'Заявление о доступности',
      updated: 'Дата заявления: {date}',
      coordinatorTitle: 'Координатор по доступности',
      coordinatorName: 'Соня Балкинд Атиас',
      sections: [
        {
          title: 'Наше обязательство',
          paragraphs: [
            'Мы считаем важным, чтобы каждый, включая людей с ограниченными возможностями, мог пользоваться сайтом и получать информацию и услуги на равных и самостоятельно. Сайт создавался с целью соответствовать израильскому стандарту 5568 и рекомендациям WCAG 2.0 уровня AA.',
          ],
        },
        {
          title: 'Что сделано для доступности',
          bullets: [
            'Полная навигация с клавиатуры с хорошо заметным выделением активного элемента',
            'Логичная структура заголовков и семантическая разметка для программ экранного доступа',
            'Достаточная контрастность текста и фона',
            'Альтернативный текст для значимых изображений',
            'Полная поддержка письма справа налево (иврит) и смена направления текста между языками',
            'Адаптивный дизайн для компьютера, планшета и телефона',
            'Формы с понятными подписями и сообщениями об ошибках',
          ],
        },
        {
          title: 'Известные ограничения',
          paragraphs: [
            'Мы продолжаем улучшать доступность сайта. Отдельные части сайта или материалы третьих сторон, например встроенная карта, могут быть доступны не в полной мере. Если вы столкнулись с трудностью, мы с радостью поможем другим способом.',
          ],
        },
      ],
    },
    privacy: {
      metaTitle: 'Политика конфиденциальности | Соня Балкинд Атиас, CPA',
      metaDescription: 'Какие данные собирают формы сайта, как они используются и как запросить их удаление.',
      h1: 'Политика конфиденциальности',
      sections: [
        {
          title: 'Какие данные мы собираем',
          paragraphs: ['Когда вы заполняете форму на сайте (обратной связи или записи на встречу), мы получаем сведения, которые вы указали:'],
          bullets: [
            'Имя и фамилия, номер телефона и адрес эл. почты (если указан)',
            'Тема обращения и свободное сообщение',
            'В форме записи на встречу: формат встречи, удобные дни и время, язык и комментарий',
            'Язык, на котором вы просматривали сайт',
          ],
        },
        {
          title: 'Как мы используем данные',
          paragraphs: ['Данные используются только для того, чтобы ответить вам и оказать услуги. Мы не продаём их и не передаём третьим лицам в маркетинговых целях.'],
        },
        {
          title: 'Где хранятся данные',
          paragraphs: ['Обращения из форм хранятся у хостинг-провайдера сайта — Netlify — и доступны нам через его систему.'],
        },
        {
          title: 'Удаление данных',
          paragraphs: ['В любой момент вы можете запросить доступ к переданным данным или их удаление, написав на указанный ниже адрес эл. почты.'],
        },
      ],
    },
  },
}
