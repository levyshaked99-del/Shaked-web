export type PreviewFit = 'contain' | 'cover'

export interface ProjectPreviewPresentation {
  fit: PreviewFit
  position?: string
  background?: 'white' | 'secondary'
  /** Stage ratio when the asset is a composed mockup, not a page capture */
  aspectRatio?: number
}

export interface ProjectCaseStudy {
  disclaimer: string
  conceptRationale: string
  objectives: readonly string[]
  uxDecisions: readonly string[]
  /** Observable facts only — hosting URL pattern, layout, locale */
  verifiedImplementation?: readonly string[]
}

export interface Project {
  id: string
  number: string
  title: string
  conceptLabel: string
  industryEn: string
  industryLine: string
  /** Short label for hero / legacy imports */
  category: string
  conceptDescription: string
  capabilities: readonly string[]
  href: string
  preview: 'image'
  /** Projects page card. Composed showcase shots include their own browser and phone. */
  previewImage: string
  /** Homepage hero crop. Page capture, separate from previewImage. */
  heroImage?: string
  previewAlt?: string
  previewPresentation: ProjectPreviewPresentation
  externalUrl: string
  caseStudy: ProjectCaseStudy
  isDemo: true
}

export const PROJECTS: Project[] = [
  {
    id: 'abnei',
    number: '01',
    title: 'אבני',
    conceptLabel: 'CONCEPT PROJECT 01',
    industryEn: 'Construction & Renovation',
    industryLine: 'אתר עסקי לחברת בנייה ושיפוצים',
    category: 'בנייה יוקרתית · שיפוצים',
    conceptDescription:
      'אתר תדמית יוקרתי עם הירו כהה, טיפוגרפיה בולטת ומסלול ברור מהכרת השירותים ועד פנייה להצעת מחיר.',
    capabilities: ['UI/UX Design', 'Web Development', 'Creative Direction'],
    href: 'https://shipotzim.vercel.app/',
    externalUrl: 'https://shipotzim.vercel.app/',
    preview: 'image',
    previewImage: '/projects/abnei-showcase.webp',
    heroImage: '/projects/abnei.png',
    previewAlt: 'אתר אבני בנייה ושיפוצים במחשב ובטלפון',
    previewPresentation: {
      fit: 'contain',
      position: 'center',
      background: 'white',
      aspectRatio: 16 / 10,
    },
    isDemo: true,
    caseStudy: {
      disclaimer:
        'פרויקט קונספט ודמו — לא עבודה עבור לקוח אמיתי. תכנים, המלצות ומספרים באתר הדמו הם להמחשה בלבד.',
      conceptRationale:
        'נוכחות דיגיטלית לבנייה יוקרתית צריכה להרגיש מדויקת ויציבה כמו החומרים בפרויקט — לא כמו תבנית שיווקית. הקונספט נשען על צילום אדריכלי חזק ועל מבנה תוכן שקוף.',
      objectives: [
        'לחזק אמון לפני כל שיחת מכירה',
        'להציג תהליך עבודה ושירותים בצורה מסודרת',
        'להניע להצעת מחיר וליצירת קשר',
      ],
      uxDecisions: [
        'הירו עם ניגודיות גבוהה ו-CTA ברור להצעת מחיר',
        'ניווט קצר לפרויקטים, שירותים ותהליך',
        'מסלול גלילה RTL: הוכחה ויזואלית → שקיפות → פנייה',
      ],
      verifiedImplementation: [
        'אתר דמו חי בכתובת shipotzim.vercel.app',
        'פריסה רספונסיבית למובייל ולדסקטופ',
      ],
    },
  },
  {
    id: 'noma',
    number: '02',
    title: 'NOMA',
    conceptLabel: 'CONCEPT PROJECT 02',
    industryEn: 'Interior Design',
    industryLine: 'אתר מותג לסטודיו לעיצוב פנים',
    category: 'עיצוב פנים · תדמית',
    conceptDescription:
      'אתר מותג רגוע עם דגש על צילום, סיפור סטודיו ומסלול שמוביל משיחת היכרות ועד יצירת קשר.',
    capabilities: ['UI/UX Design', 'Web Development', 'Brand Experience'],
    href: 'https://noma-web-zeta.vercel.app/',
    externalUrl: 'https://noma-web-zeta.vercel.app/',
    preview: 'image',
    previewImage: '/projects/noma-showcase.webp',
    heroImage: '/projects/noma.png',
    previewAlt: 'אתר NOMA עיצוב פנים במחשב ובטלפון',
    previewPresentation: {
      fit: 'contain',
      position: 'center',
      background: 'white',
      aspectRatio: 16 / 10,
    },
    isDemo: true,
    caseStudy: {
      disclaimer:
        'פרויקט קונספט ודמו. פרסונות, ציטוטים ופרטי קשר באתר הם פיקטיביים למטרות הדגמה.',
      conceptRationale:
        'מותג עיצוב פנים נבנה דרך קצב וחומריות, לא דרך עומס. הקונספט משאיר אוויר לצילום ומחבר בין סטודיו לאופן החיים של הלקוח.',
      objectives: [
        'להציג גישת סטודיו פרימיום ואישית',
        'להסביר תהליך לפני הצגת פרויקטים',
        'להוביל לשיחת היכרות ללא לחץ מסחרי',
      ],
      uxDecisions: [
        'הירו ויזואלי עם טיפוגרפיה שקטה',
        'ציטוטים ומקטעי ערך להנכחת גישה',
        'צעדי תהליך ממוספרים ויצירת קשר בולטת',
      ],
      verifiedImplementation: [
        'אתר דמו חי בכתובת noma-web-zeta.vercel.app',
        'פריסה רספונסיבית למובייל ולדסקטופ',
      ],
    },
  },
  {
    id: 'noa-barak-interiors',
    number: '03',
    title: 'נועה ברק',
    conceptLabel: 'CONCEPT PROJECT 03',
    industryEn: 'Interior Architecture',
    industryLine: 'אתר יוקרה לסטודיו לאדריכלות פנים',
    category: 'עיצוב פנים',
    conceptDescription:
      'אתר יוקרה לסטודיו לעיצוב פנים, עם טיפוגרפיה בסגנון מגזין, סליידר "מהסקיצה לביצוע" ועמוד מלא לכל פרויקט.',
    capabilities: ['עיצוב פנים', 'יוקרה', 'RTL', 'מותאם מובייל'],
    href: 'https://noa-barak-interiors.vercel.app',
    externalUrl: 'https://noa-barak-interiors.vercel.app',
    preview: 'image',
    previewImage: '/projects/noa-barak-interiors-showcase.webp',
    previewAlt: 'אתר נועה ברק אדריכלות פנים במחשב ובטלפון',
    previewPresentation: {
      fit: 'contain',
      position: 'center',
      background: 'white',
      aspectRatio: 16 / 10,
    },
    isDemo: true,
    caseStudy: {
      disclaimer:
        'פרויקט קונספט ודמו — לא עבודה עבור לקוח אמיתי. תכנים, שמות ופרטי קשר באתר הדמו הם להמחשה בלבד.',
      conceptRationale:
        'סטודיו לעיצוב פנים צריך אתר בקצב של מגזין: טיפוגרפיה שקטה, צילום שמוביל, ועמוד מלא לכל פרויקט. הסליידר "מהסקיצה לביצוע" מחבר בין הרעיון לחלל המוגמר.',
      objectives: [
        'להציג שפת סטודיו יוקרתית וברורה',
        'לתת לכל פרויקט עמוד עם גלריה, חומרים ופרטי עבודה',
        'להוביל לפנייה עם בחירת סוג וגודל הנכס',
      ],
      uxDecisions: [
        'סליידר אינטראקטיבי שמשווה בין סקיצה לחלל מוגמר',
        'עמודי פרויקט עם גלריה, פלטת חומרים ופרטי עבודה',
        'סינון פרויקטים לפי סוג חלל',
        'טופס פנייה עם בחירת סוג וגודל נכס',
        'תמונות פתיחה מותאמות לטלפון ולמחשב',
      ],
      verifiedImplementation: [
        'אתר דמו חי בכתובת noa-barak-interiors.vercel.app',
        'פריסה רספונסיבית למובייל ולדסקטופ',
      ],
    },
  },
  {
    id: 'kav-ofek-architects',
    number: '04',
    title: 'קו אופק',
    conceptLabel: 'CONCEPT PROJECT 04',
    industryEn: 'Architecture',
    industryLine: 'אתר למשרד אדריכלים',
    category: 'אדריכלות',
    conceptDescription:
      'אתר למשרד אדריכלים בשפה של גיליון שרטוט: בטון, שחור ולבן, ושרטוט תלת מימדי שמצייר את עצמו.',
    capabilities: ['אדריכלות', 'בתים פרטיים', 'אנימציה', 'מותאם מובייל'],
    href: 'https://kav-ofek-architects.vercel.app',
    externalUrl: 'https://kav-ofek-architects.vercel.app',
    preview: 'image',
    previewImage: '/projects/kav-ofek-architects-showcase.webp',
    previewAlt: 'אתר קו אופק אדריכלים במחשב ובטלפון',
    previewPresentation: {
      fit: 'contain',
      position: 'center',
      background: 'white',
      aspectRatio: 16 / 10,
    },
    isDemo: true,
    caseStudy: {
      disclaimer:
        'פרויקט קונספט ודמו — לא עבודה עבור לקוח אמיתי. תכנים, שמות ופרטי קשר באתר הדמו הם להמחשה בלבד.',
      conceptRationale:
        'משרד אדריכלים מדבר בשפת השרטוט. הקונספט נשען על בטון, שחור ולבן, ועל שרטוט אקסונומטרי שמצייר את עצמו — בלי לקשט את העבודה.',
      objectives: [
        'להציג פרויקטים בקצב של גיליון שרטוט',
        'להסביר את האתגר, הפתרון והנתונים הטכניים',
        'להוביל להיכרות דרך תהליך עבודה ברור',
      ],
      uxDecisions: [
        'גלריית פרויקטים נגללת לרוחב',
        'עמוד פרויקט עם האתגר, הפתרון וטבלת נתונים טכניים',
        'תצוגת תמונות במסך מלא',
        'שרטוט אקסונומטרי מונפש',
        'טבלת שירותים ותהליך עבודה בחמישה שלבים',
      ],
      verifiedImplementation: [
        'אתר דמו חי בכתובת kav-ofek-architects.vercel.app',
        'פריסה רספונסיבית למובייל ולדסקטופ',
      ],
    },
  },
  {
    id: 'alon-carpentry',
    number: '05',
    title: 'אלון נגרות',
    conceptLabel: 'CONCEPT PROJECT 05',
    industryEn: 'Carpentry & Kitchens',
    industryLine: 'אתר לנגרייה ומטבחים בהתאמה אישית',
    category: 'נגרות ומטבחים',
    conceptDescription:
      'אתר לנגרייה ומטבחים בהתאמה אישית בגווני אגוז ופליז, עם בורר קולקציות וטופס הצעת מחיר בשלושה שלבים.',
    capabilities: ['נגרות', 'מטבחים', 'טופס חכם', 'מותאם מובייל'],
    href: 'https://alon-carpentry-sigma.vercel.app',
    externalUrl: 'https://alon-carpentry-sigma.vercel.app',
    preview: 'image',
    previewImage: '/projects/alon-carpentry-showcase.webp',
    previewAlt: 'אתר אלון נגרות ומטבחים במחשב ובטלפון',
    previewPresentation: {
      fit: 'contain',
      position: 'center',
      background: 'white',
      aspectRatio: 16 / 10,
    },
    isDemo: true,
    caseStudy: {
      disclaimer:
        'פרויקט קונספט ודמו — לא עבודה עבור לקוח אמיתי. תכנים, שמות ופרטי קשר באתר הדמו הם להמחשה בלבד.',
      conceptRationale:
        'נגרייה בהתאמה אישית צריכה להרגיש כמו החומר: אגוז ופליז, מפרט שאפשר לבחור, ומסלול הצעת מחיר שלא מתחיל בטופס ארוך.',
      objectives: [
        'לאפשר בחירה בין קולקציות לפני שיחת מכירה',
        'לאסוף הצעת מחיר בשלבים קצרים',
        'להציג את הנגרייה ואת תהליך העבודה',
      ],
      uxDecisions: [
        'בורר קולקציות שמחליף תמונה, מפרט וגוונים',
        'טופס הצעת מחיר בשלבים עם פס התקדמות',
        'אזור "הנגרייה" עם נתונים מונפשים',
        'תהליך עבודה בארבעה שלבים',
        'כפתור וואטסאפ צף',
      ],
      verifiedImplementation: [
        'אתר דמו חי בכתובת alon-carpentry-sigma.vercel.app',
        'פריסה רספונסיבית למובייל ולדסקטופ',
      ],
    },
  },
]
