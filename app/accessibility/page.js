import Breadcrumbs from '../../components/Breadcrumbs';
import JsonLd from '../../components/JsonLd';
import { CONTACT, SITE_URL, buildBreadcrumbJsonLd } from '../../lib/seo';

export const metadata = {
  title: 'הצהרת נגישות',
  description:
    'הצהרת הנגישות של אתר תיאטרונית — רונית לוז בהתאם לתקן הישראלי ת״י 5568 ורמת WCAG 2.1 AA, כולל פרטי רכזת הנגישות ודרכי פנייה.',
  alternates: { canonical: '/accessibility' },
};

export default function AccessibilityPage() {
  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'הצהרת נגישות', href: '/accessibility' },
  ];

  return (
    <main className="legal-page">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="legal-header">
        <span className="cards-eyebrow">נגישות ושוויון</span>
        <h1 className="legal-title">הצהרת נגישות</h1>
        <p className="legal-updated">עודכן לאחרונה: 27 בדצמבר 2026</p>
      </header>

      <div className="legal-card">
        <section className="legal-section">
          <h2>מחויבותנו לנגישות</h2>
          <p>
            באתר <strong>תיאטרונית — רונית לוז</strong> ({SITE_URL}) אנו רואים חשיבות רבה במתן שירות שוויוני, מכבד, נגיש ונוח לכלל הגולשים, ובפרט לאנשים עם מוגבלויות.
            האתר הותאם בהתאם להוראות חוק שוויון זכויות לאנשים עם מוגבלות, התשנ״ח-1998, ותקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013, ועומד בהנחיות התקן הישראלי <strong>ת״י 5568</strong> המבוסס על הנחיות <strong>WCAG 2.1 ברמה AA</strong>.
          </p>
        </section>

        <section className="legal-section">
          <h2>התאמות הנגישות שבוצעו באתר</h2>
          <ul>
            <li><strong>תפריט נגישות מובנה:</strong> בכל עמודי האתר מופיע כפתור נגישות ייעודי (בפינה הימנית התחתונה) המאפשר הגדלת טקסט ב-3 רמות, מעבר למצב ניגודיות גבוהה, גווני אפור, הדגשת קישורים, מעבר לגופן קריא, עצירת אנימציות ותנועות, והגדלת סמן העכבר.</li>
            <li><strong>ניווט מלא באמצעות מקלדת:</strong> ניתן לנווט באתר באמצעות מקשי <code>Tab</code>, <code>Shift + Tab</code>, <code>Enter</code> ו-<code>Esc</code>, כולל קישור ״דלג לתוכן הראשי״ בראש כל עמוד וסימון מיקוד (Focus) ברור.</li>
            <li><strong>מבנה סמנטי ותמיכה בקוראי מסך:</strong> היררכיית כותרות תקנית (<code>H1</code>–<code>H4</code>), תגיות ARIA, תיאורי חלופה (<code>alt</code>) לתמונות, ופירורי לחם לניווט ברור.</li>
            <li><strong>התאמה למובייל ורספונסיביות:</strong> האתר מותאם למסכים בגדלים שונים — טלפונים ניידים, טאבלטים ומחשבים — ותומך בהגדלת תצוגה בדפדפן עד 200% ללא אובדן מידע.</li>
            <li><strong>הפחתת תנועה:</strong> האתר מכבד את הגדרת מערכת ההפעלה <code>prefers-reduced-motion</code> וכולל אפשרות ידנית לעצירת אנימציות וגלריות נעות.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>דפדפנים וטכנולוגיות נתמכות</h2>
          <p>
            האתר נבדק ותואם לגרסאות העדכניות של הדפדפנים הנפוצים (Google Chrome, Safari, Firefox ו-Microsoft Edge) בסביבת מחשב (Windows ו-macOS) וטלפונים ניידים (iOS ו-Android).
          </p>
        </section>

        <section className="legal-section">
          <h2>סייגים לנגישות</h2>
          <p>
            חרף מאמצינו להנגיש את כלל הדפים והתכנים באתר, ייתכן שיתגלו חלקים מסוימים שטרם הונגשו במלואם או תכנים שמקורם בשירותי צד שלישי (כגון סרטוני YouTube מוטמעים או תמונות כרזות ישנות). אנו ממשיכים לפעול באופן שוטף לשיפור הנגישות ולהנגשת כל תוכן חדש המועלה לאתר.
          </p>
        </section>

        <section className="legal-section">
          <h2>הנגשת הצגות, סדנאות ושירות פרונטלי</h2>
          <p>
            פעילויות תיאטרונית (הצגות, מופעים וסדנאות) מתקיימות במוסדות המזמינים (גני ילדים, בתי ספר, מתנ״סים, מרכזי יום ובתי אבות) ברחבי הארץ — אין קבלת קהל בכתובת קבועה. בעת תיאום הצגה או סדנא ניתן לתאם מראש התאמות נגישות ייחודיות עבור הקהל המשתתף (כולל קבוצות עם צרכים מיוחדים, כבדי שמיעה וגיל שלישי).
          </p>
        </section>

        <section className="legal-section">
          <h2>פרטי רכזת הנגישות ודרכי פנייה</h2>
          <p>
            נתקלתם בבעיית נגישות באתר או שיש לכם הצעה לשיפור? נשמח מאוד לשמוע ולטפל בכך בהקדם האפשרי:
          </p>
          <div className="legal-contact-box">
            <div><strong>רכזת הנגישות:</strong> רונית לוז</div>
            <div>
              <strong>טלפון:</strong>{' '}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </div>
            <div>
              <strong>דוא״ל:</strong>{' '}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
            <div>
              <strong>וואטסאפ:</strong>{' '}
              <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
                שליחת הודעה ישירה בוואטסאפ
              </a>
            </div>
          </div>
          <p style={{ marginTop: 'var(--sp-3)' }}>
            כדי שנוכל לטפל בפנייה בצורה המהירה והיעילה ביותר, מומלץ לציין את כתובת העמוד (URL), תיאור הבעיה וסוג הדפדפן או המכשיר שבו נעשה שימוש.
          </p>
        </section>
      </div>
    </main>
  );
}
