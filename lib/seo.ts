export const SITE_URL = 'https://www.ronitluz.co.il';
export const SITE_NAME = 'תיאטרונית';
export const SITE_BRAND = 'תיאטרונית — רונית לוז';
export const DEFAULT_DESCRIPTION =
  'תיאטרונית של רונית לוז — תיאטרון בובות רגשי-חברתי ובובותרפיה. הצגות ילדים ערכיות, מופעים והרצאות לבני נוער, מבוגרים וגיל שלישי, וסדנאות מקצועיות לצוותי חינוך והורים ברחבי הארץ.';
export const DEFAULT_OG_IMAGE = '/logo2.jpeg';

export const CONTACT = {
  phoneDisplay: '054-2043429',
  phoneHref: 'tel:+972542043429',
  phoneInternational: '+972-54-204-3429',
  email: 'ronitluz@gmail.com',
  whatsappUrl:
    'https://wa.me/972542043429?text=%D7%A9%D7%9C%D7%95%D7%9D%20%D7%A8%D7%95%D7%A0%D7%99%D7%AA%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A4%D7%A8%D7%98%D7%99%D7%9D%20%D7%A2%D7%9C%20%D7%94%D7%A6%D7%92%D7%95%D7%AA%20%D7%95%D7%A1%D7%93%D7%A0%D7%90%D7%95%D7%AA%20%D7%91%D7%AA%D7%99%D7%90%D7%98%D7%A8%D7%95%D7%A0%D7%99%D7%AA',
  facebookUrl:
    'https://www.facebook.com/people/%D7%A8%D7%95%D7%A0%D7%99%D7%AA-%D7%9C%D7%95%D7%96/pfbid02SbjbiMhqzTboYLosfbYLov4xSmjpNktijZS5wyZiF32EovMtkCRMUDBdjC3QJfiRl/',
};

export function stripHtmlAndClamp(text?: string | null, maxLength = 158): string {
  if (!text) return '';
  const cleaned = String(text)
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length <= maxLength) return cleaned;
  const cut = cleaned.slice(0, maxLength);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut).trim()}…`;
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'PerformingGroup',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: [SITE_BRAND, 'תיאטרונית בובותרפיה', 'רונית לוז תיאטרון בובות'],
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
          width: 2048,
          height: 1548,
        },
        image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
        description: DEFAULT_DESCRIPTION,
        telephone: CONTACT.phoneInternational,
        email: CONTACT.email,
        sameAs: [CONTACT.facebookUrl],
        areaServed: {
          '@type': 'Country',
          name: 'Israel',
        },
        founder: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#founder`,
          name: 'רונית לוז',
          jobTitle: 'מייסדת תיאטרונית, בובנאית ובובותרפיסטית',
          url: `${SITE_URL}/about`,
        },
        knowsAbout: [
          'תיאטרון בובות',
          'בובותרפיה',
          'הצגות ילדים',
          'הצגה ליום השואה',
          'הצגות והרצאות לבני נוער',
          'סדנאות לגננות ומורות',
          'מופעים לגיל השלישי',
          'הכנה לכיתה א׳',
          'חינוך רגשי חברתי',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'הצגות תיאטרון בובות וסדנאות בובותרפיה — תיאטרונית',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'הצגות תיאטרון בובות לילדים (גנים ובתי ספר יסודיים)' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'הצגות והרצאות לבני נוער, אולפנות ותיכונים' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'מופעים והצגות לגיל השלישי, בתי אבות ומרכזי יום' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'הצגה מרגשת ליום השואה — חוהל׳ה משואה לתקומה' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'סדנאות בובותרפיה והשתלמויות לגננות, מורות והורים' } },
          ],
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_BRAND,
        inLanguage: 'he-IL',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.href.startsWith('http') ? item.href : `${SITE_URL}${item.href}`,
    })),
  };
}

export function buildShowJsonLd(
  show: {
    id: string;
    title?: string;
    description?: string;
    mainImg?: string;
    audience?: string;
    kind?: string;
    presentationFormats?: Array<{ image?: string }>;
  },
  reviews: Array<{
    recommenderName?: string;
    content?: string;
  }> = [],
) {
  const image = show.mainImg || show.presentationFormats?.[0]?.image || `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  const fullImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const validReviews = reviews
    .filter((r) => r?.content && r?.recommenderName)
    .slice(0, 5)
    .map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.recommenderName },
      reviewBody: stripHtmlAndClamp(r.content, 300),
    }));

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${SITE_URL}/show/${show.id}#service`,
    name: show.title || 'הצגה',
    serviceType: show.kind === 'workshop' ? 'סדנת בובותרפיה ותיאטרון בובות' : 'הצגת תיאטרון בובות',
    description: stripHtmlAndClamp(show.description, 300) || DEFAULT_DESCRIPTION,
    image: fullImage,
    url: `${SITE_URL}/show/${show.id}`,
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'Country', name: 'Israel' },
    ...(show.audience
      ? {
          audience: {
            '@type': 'Audience',
            audienceType: show.audience,
          },
        }
      : {}),
    ...(validReviews.length > 0 ? { review: validReviews } : {}),
  };
}

export const HOME_FAQ_ITEMS = [
  {
    q: 'לאילו גילאים מתאימות ההצגות והסדנאות של תיאטרונית?',
    a: 'בתיאטרונית תמצאו מגוון רחב של הצגות תיאטרון בובות, מופעים והרצאות לכל גיל: הצגות ילדים ערכיות לגילאי 4–10 (גנים ובתי ספר יסודיים, כולל הכנה לעלייה לכיתה א׳ וסיפורי מורשת כמו יוסף מוקיר שבת וכוחה של מילה), הצגות והרצאות לבני נוער, אולפנות ותיכונים, מופעים מרגשים ליום השואה ולגיל השלישי, וכן סדנאות והשתלמויות לצוותי חינוך והורים.',
  },
  {
    q: 'מה זה בובותרפיה ואיך זה משתלב בהצגות ובסדנאות?',
    a: 'בובותרפיה (טיפול וחינוך באמצעות בובות תיאטרון) משתמשת בבובה כ"אובייקט מתווך" שמאפשר לילדים, בני נוער ומבוגרים להביע רגשות, התמודדויות ושאלות בצורה בטוחה, חווייתית ומקרבת. רונית לוז משלבת את גישת הבובותרפיה בכל הצגה, הרצאה וסדנא.',
  },
  {
    q: 'לאילו מוסדות ומסגרות ניתן להזמין הצגה או סדנא?',
    a: 'הפעילויות מותאמות במיוחד לגני ילדים, בתי ספר יסודיים, תיכונים, אולפנות, מדרשות, מתנ״סים, ספריות עירוניות, מרכזי הורים, השתלמויות גננות ומורות, בתי אבות, מרכזי יום ודיור מוגן לגיל השלישי — וכן לאירועים קהילתיים ומשפחתיים.',
  },
  {
    q: 'באילו אזורים בארץ רונית לוז מופיעה?',
    a: 'תיאטרונית מגיעה להצגות, מופעים וסדנאות בפריסה ארצית — מרכז, שרון, ירושלים, צפון ודרום — עם כל הציוד, הבמה והבובות המקצועיות.',
  },
  {
    q: 'איך מתאמים ומזמינים הצגה, הרצאה או סדנא?',
    a: 'אפשר ליצור קשר ישירות בוואטסאפ, בשיחת טלפון למספר 054-2043429 או באימייל, לספר על קהל היעד והאירוע, ורונית תעזור להתאים את ההצגה או הסדנא המדויקת ביותר עבורכם.',
  },
];

export function buildFaqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

export function buildCategoryJsonLd(
  category: { id: string; title?: string; description?: string; mainImg?: string },
  items: Array<{ id: string; title?: string }> = [],
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.title || 'קטגוריה',
    description: stripHtmlAndClamp(category.description, 300) || DEFAULT_DESCRIPTION,
    url: `${SITE_URL}/category/${category.id}`,
    inLanguage: 'he-IL',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    ...(items.length > 0
      ? {
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: items.map((item, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              name: item.title || item.id,
              url: `${SITE_URL}/show/${item.id}`,
            })),
          },
        }
      : {}),
  };
}
