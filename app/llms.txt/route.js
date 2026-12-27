import {
  getAllShows,
  getAllCategories,
  getAboutData,
  getPuppetsData,
} from '../../lib/data';
import { SITE_URL, SITE_BRAND, CONTACT, DEFAULT_DESCRIPTION, stripHtmlAndClamp } from '../../lib/seo';

export const revalidate = 3600;

const CATEGORY_HE = {
  kids: 'ילדים',
  youth: 'בני נוער',
  adults: 'מבוגרים וגיל שלישי',
};

export async function GET() {
  const [showsMap, categoriesMap, aboutData, puppetsData] = await Promise.all([
    getAllShows(),
    getAllCategories(),
    getAboutData(),
    getPuppetsData(),
  ]);

  const shows = Object.values(showsMap || {});
  const categories = Object.values(categoriesMap || {});

  const lines = [
    `# ${SITE_BRAND}`,
    '',
    `> ${DEFAULT_DESCRIPTION}`,
    '',
    '## פרטי העסק והתקשרות',
    `- **שם העסק:** תיאטרונית — רונית לוז`,
    `- **תחום:** תיאטרון בובות רגשי-חברתי, בובותרפיה, הצגות ילדים, הצגות והרצאות לבני נוער, מופעים לגיל השלישי, סדנאות לצוותי חינוך והורים`,
    `- **אזור פעילות:** כל הארץ (פריסה ארצית בישראל — גני ילדים, בתי ספר, אולפנות, תיכונים, מתנ״סים, ספריות, בתי אבות ודיור מוגן)`,
    `- **אתר רשמי:** ${SITE_URL}`,
    `- **טלפון:** ${CONTACT.phoneDisplay} (${CONTACT.phoneInternational})`,
    `- **דוא״ל:** ${CONTACT.email}`,
    `- **וואטסאפ:** ${CONTACT.whatsappUrl}`,
    `- **פייסבוק:** ${CONTACT.facebookUrl}`,
    '',
    '## עמודים ראשיים',
    `- [דף הבית](${SITE_URL}/): סקירה מלאה של תיאטרונית, קטלוג ההצגות והסדנאות ושאלות נפוצות`,
    `- [קצת עלי — רונית לוז](${SITE_URL}/about): ${stripHtmlAndClamp(aboutData?.mainDescription, 140) || 'סיפור הקמת תיאטרונית והניסיון המקצועי של רונית לוז'}`,
    `- [עולם הבובות ובובותרפיה](${SITE_URL}/puppets): ${stripHtmlAndClamp(puppetsData?.subtitle || puppetsData?.paragraph, 140) || 'הגישה החינוכית-טיפולית של בובותרפיה ותיאטרון בובות'}`,
    `- [המלצות חמות](${SITE_URL}/testimonials): המלצות אמיתיות ממנהלי מוסדות, גננות, מורות והורים`,
    `- [יצירת קשר והזמנות](${SITE_URL}/contact): טלפון, וואטסאפ ודוא״ל לתיאום הצגות וסדנאות`,
    '',
  ];

  if (categories.length > 0) {
    lines.push('## קטגוריות ראשיות');
    for (const cat of categories) {
      const desc = stripHtmlAndClamp(cat.description, 120);
      lines.push(
        `- [${cat.title}](${SITE_URL}/category/${encodeURIComponent(cat.id)})${desc ? `: ${desc}` : ''}`,
      );
    }
    lines.push('');
  }

  if (shows.length > 0) {
    lines.push('## הצגות, מופעים וסדנאות');
    for (const s of shows) {
      const catLabel = CATEGORY_HE[s.category] || '';
      const meta = [catLabel, s.audience].filter(Boolean).join(' · ');
      const desc = stripHtmlAndClamp(s.description, 150);
      lines.push(
        `- [${s.title}](${SITE_URL}/show/${encodeURIComponent(s.id)})${meta ? ` (${meta})` : ''}${desc ? `: ${desc}` : ''}`,
      );
    }
    lines.push('');
  }

  lines.push('## קובץ מידע מורחב למודלי שפה');
  lines.push(`- [llms-full.txt](${SITE_URL}/llms-full.txt): תיאורים מלאים, שאלות ותשובות והמלצות מפורטות`);
  lines.push('');

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
