import {
  getAllShows,
  getAllCategories,
  getAboutData,
  getPuppetsData,
  getRecommendations,
} from '../../lib/data';
import {
  SITE_URL,
  SITE_BRAND,
  CONTACT,
  DEFAULT_DESCRIPTION,
  HOME_FAQ_ITEMS,
  stripHtmlAndClamp,
} from '../../lib/seo';

export const revalidate = 3600;

export async function GET() {
  const [showsMap, categoriesMap, aboutData, puppetsData, recsMap] = await Promise.all([
    getAllShows(),
    getAllCategories(),
    getAboutData(),
    getPuppetsData(),
    getRecommendations(),
  ]);

  const shows = Object.values(showsMap || {});
  const categories = Object.values(categoriesMap || {});
  const recs = Object.values(recsMap || {});

  const lines = [
    `# ${SITE_BRAND} — מדריך מידע מלא (llms-full.txt)`,
    '',
    DEFAULT_DESCRIPTION,
    '',
    '## פרטי התקשרות והזמנה',
    `- אתר: ${SITE_URL}`,
    `- טלפון: ${CONTACT.phoneDisplay}`,
    `- דוא״ל: ${CONTACT.email}`,
    `- אזור שירות: כל רחבי ישראל`,
    '',
  ];

  if (aboutData?.mainDescription) {
    lines.push('## אודות רונית לוז ותיאטרונית');
    lines.push(stripHtmlAndClamp(aboutData.mainDescription, 2000));
    lines.push('');
  }

  if (puppetsData?.paragraph) {
    lines.push(`## ${puppetsData.title || 'עולם הבובות ובובותרפיה'}`);
    if (puppetsData.subtitle) lines.push(stripHtmlAndClamp(puppetsData.subtitle, 500));
    lines.push(stripHtmlAndClamp(puppetsData.paragraph, 2000));
    if (Array.isArray(puppetsData.infoList)) {
      for (const item of puppetsData.infoList) {
        if (item?.title || item?.text) {
          lines.push(`- **${item.title || ''}:** ${item.text || ''}`);
        }
      }
    }
    lines.push('');
  }

  if (categories.length > 0) {
    lines.push('## קטגוריות פעילות');
    for (const cat of categories) {
      lines.push(`### ${cat.title}`);
      lines.push(`קישור: ${SITE_URL}/category/${encodeURIComponent(cat.id)}`);
      if (cat.description) lines.push(stripHtmlAndClamp(cat.description, 600));
      lines.push('');
    }
  }

  if (shows.length > 0) {
    lines.push('## קטלוג ההצגות, המופעים והסדנאות המלא');
    for (const s of shows) {
      lines.push(`### ${s.title}`);
      lines.push(`- קישור: ${SITE_URL}/show/${encodeURIComponent(s.id)}`);
      if (s.audience) lines.push(`- קהל יעד: ${s.audience}`);
      if (s.description) lines.push(`- תיאור: ${stripHtmlAndClamp(s.description, 1000)}`);
      if (s.creatorCredentials) {
        lines.push(`- יוצרת ומבצעת: ${s.creatorName || 'רונית לוז'} — ${s.creatorCredentials}`);
      }
      if (s.socialProof) lines.push(`- ניסיון וקהלים: ${s.socialProof}`);
      lines.push('');
    }
  }

  lines.push('## שאלות נפוצות');
  for (const item of HOME_FAQ_ITEMS) {
    lines.push(`### ${item.q}`);
    lines.push(item.a);
    lines.push('');
  }

  if (recs.length > 0) {
    lines.push('## המלצות מלקוחות ומוסדות');
    for (const r of recs) {
      const who = [r.recommenderName, r.recommenderRole, r.date].filter(Boolean).join(' · ');
      const body = stripHtmlAndClamp(r.content, 500);
      if (body) {
        lines.push(`- **${who || 'ממליץ/ה'}** (${SITE_URL}/recommendation/${encodeURIComponent(r.id)}): ${body}`);
      }
    }
    lines.push('');
  }

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
