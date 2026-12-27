import Breadcrumbs from '../../components/Breadcrumbs';
import JsonLd from '../../components/JsonLd';
import { CONTACT, SITE_URL, buildBreadcrumbJsonLd } from '../../lib/seo';

export const metadata = {
  title: 'מדיניות פרטיות',
  description:
    'מדיניות הפרטיות של אתר תיאטרונית — רונית לוז בהתאם לחוק הגנת הפרטיות הישראלי (כולל תיקון 13): שימוש בעוגיות, אבטחת מידע וזכויות המשתמש.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'מדיניות פרטיות', href: '/privacy' },
  ];

  return (
    <main className="legal-page">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="legal-header">
        <span className="cards-eyebrow">פרטיות ושקיפות</span>
        <h1 className="legal-title">מדיניות פרטיות</h1>
        <p className="legal-updated">עודכן לאחרונה: 27 בדצמבר 2026</p>
      </header>

      <div className="legal-card">
        <section className="legal-section">
          <h2>1. כללי</h2>
          <p>
            ברוכים הבאים לאתר <strong>תיאטרונית — רונית לוז</strong> ({SITE_URL}). אנו מכבדים את פרטיות המבקרים והפונים באתר ופועלים בהתאם להוראות חוק הגנת הפרטיות, התשמ״א-1981 (לרבות תיקון 13 לחוק) והתקנות מכוחו.
          </p>
          <p>
            מדיניות זו מסבירה איזה מידע נאסף בעת השימוש באתר, כיצד אנו משתמשים בו, מהן הזכויות העומדות לרשותכם וכיצד ניתן לפנות אלינו בכל שאלה.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. איזה מידע נאסף באתר?</h2>
          <ul>
            <li><strong>גלישה רגילה באתר:</strong> ניתן לגלוש בכל עמודי האתר ללא צורך בהרשמה, מסירת פרטים אישיים או תשלום מקוון.</li>
            <li><strong>פניות יזומות ליצירת קשר:</strong> כאשר אתם פונים אלינו ביוזמתכם באמצעות טלפון, וואטסאפ או דוא״ל, אנו מקבלים את הפרטים שבחרתם למסור (כגון שם, טלפון, כתובת דוא״ל ותוכן הפנייה) אך ורק לצורך מתן מענה ותיאום הצגות, הרצאות או סדנאות.</li>
            <li><strong>מידע טכני בסיסי:</strong> שרתי האחסון והרשת (Vercel ו-Firebase / Google Cloud) עשויים לתעד נתונים טכניים כלליים לצורכי אבטחה, יציבות ותפעול תקין (כגון כתובת IP, סוג דפדפן וזמני גישה).</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>3. עוגיות (Cookies) ואחסון מקומי</h2>
          <p>
            האתר עושה שימוש באחסון מקומי (<code>localStorage</code>) ובעוגיות חיוניות לצורך:
          </p>
          <ul>
            <li>שמירת העדפות הנגישות שבחרתם (גודל טקסט, ניגודיות, עצירת אנימציות וכדומה).</li>
            <li>זכירת אישור הודעת העוגיות כך שלא תוצג לכם שוב בכל כניסה.</li>
            <li>הצגת סרטוני וידאו מוטמעים מ-YouTube (הכפופים למדיניות הפרטיות של Google/YouTube).</li>
          </ul>
          <p>
            ניתן לחסום או למחוק עוגיות ואחסון מקומי בכל עת דרך הגדרות הדפדפן שלכם.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. מטרות השימוש במידע ומסירה לצדדים שלישיים</h2>
          <p>
            המידע שתמסרו בפנייה ישירה משמש אך ורק לצורך יצירת קשר חוזר, מתן הצעת מחיר ותיאום הפעילות שביקשתם. <strong>אנו לא מוכרים, משכירים או מעבירים מידע אישי לצדדים שלישיים לצורכי שיווק או פרסום</strong>, למעט שימוש בספקי תשתית טכניים הכרחיים להפעלת האתר (אחסון אתר ומסד נתונים) או במקרה של חובה חוקית.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. אבטחת מידע</h2>
          <p>
            האתר פועל בתקשורת מוצפנת (HTTPS/SSL) ונוקט אמצעי אבטחה מקובלים להגנה על המידע ותשתיות האתר מפני גישה בלתי מורשית.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. זכות עיון, תיקון ומחיקת מידע</h2>
          <p>
            על פי חוק הגנת הפרטיות, כל אדם זכאי לעיין במידע אישי המוחזק אודותיו, וכן לבקש את תיקונו או מחיקתו. לבקשות בנושא פרטיות ניתן לפנות ישירות לבעלת האתר:
          </p>
          <div className="legal-contact-box">
            <div><strong>בעלת האתר ואחראית פרטיות:</strong> רונית לוז — תיאטרונית</div>
            <div>
              <strong>דוא״ל:</strong>{' '}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
            <div>
              <strong>טלפון:</strong>{' '}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </div>
          </div>
        </section>

        <section className="legal-section">
          <h2>7. עדכונים למדיניות</h2>
          <p>
            אנו רשאים לעדכן מדיניות פרטיות זו מעת לעת בהתאם לשינויים באתר או בדרישות הדין. הגרסה העדכנית תפורסם תמיד בעמוד זה בציון תאריך העדכון.
          </p>
        </section>
      </div>
    </main>
  );
}
