import architectureImage from '../../assets/who-its-for/architecture.jpg'
import buildingDesignImage from '../../assets/who-its-for/building-design.jpg'
import interiorImage from '../../assets/who-its-for/interior.jpg'
import renovationImage from '../../assets/who-its-for/renovation.jpg'

export interface WhoItsForAudience {
  id: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
}

export const WHO_ITS_FOR_EYEBROW = "WHO IT'S FOR"

export const WHO_ITS_FOR_HEADLINE = 'אתרים שמדברים בשפת העיצוב, האדריכלות והביצוע.'

export const WHO_ITS_FOR_SUPPORTING =
  'מביאים התמחות וניסיון מעולמות העיצוב, האדריכלות והשיפוצים — ויוצרים פתרונות דיגיטליים לעסקים שרוצים לקחת את הנוכחות שלהם קדימה.'

export const WHO_ITS_FOR_AUDIENCES: WhoItsForAudience[] = [
  {
    id: 'interior',
    title: 'מעצבי פנים',
    description: 'סטודיואים ומעצבים שמציגים שפה ויזואלית, פרויקטים ותהליך עבודה.',
    imageSrc: interiorImage,
    imageAlt: 'סלון מעוצב עם ריהוט ניטרלי ותאורה טבעית — עיצוב פנים',
  },
  {
    id: 'architecture',
    title: 'אדריכלים',
    description: 'משרדים שצריכים אתר שמשקף תכנון, דיוק ורמת ביצוע גבוהה.',
    imageSrc: architectureImage,
    imageAlt: 'חזית מבנה מודרני עם קווים גאומטריים — אדריכלות',
  },
  {
    id: 'renovation',
    title: 'קבלנים וחברות שיפוצים',
    description: 'עסקים שמציגים אמינות, היקפים והוכחות עבודה בשטח.',
    imageSrc: renovationImage,
    imageAlt: 'צוות בטיחות באתר בנייה עם רשתות ברזל — שיפוצים ובנייה',
  },
  {
    id: 'building-design',
    title: 'בנייה ועיצוב',
    description: 'חברות שמשלבות בנייה, פיתוח או מוצר עם זהות מקצועית ברורה.',
    imageSrc: buildingDesignImage,
    imageAlt: 'מרחב משרדי מודרני עם חומרים ותאורה מעוצבים — בנייה ועיצוב',
  },
]
