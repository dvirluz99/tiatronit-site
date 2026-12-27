import Link from 'next/link';
import Breadcrumbs from '../../components/Breadcrumbs';
import JsonLd from '../../components/JsonLd';
import { CONTACT, SITE_URL, buildBreadcrumbJsonLd } from '../../lib/seo';

export const metadata = {
  title: 'תנאי שימוש',
  description:
    'תנאי השימוש באתר תיאטרונית — רונית לוז: אופי האתר, זכויות יוצרים וקניין רוחני, הגבלת אחריות ויצירת קשר.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'תנאי שימוש', href: '/terms' },
  ];

  return (
    <main className="legal-page">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="legal-header">
        <span className="cards-eyebrow">תקנון האתר</span>
        <h1 className="legal-title">תנאי שימוש</h1>
        <p className="legal-updated">עודכן לאחרונה: 27 בדצמבר 2026</p>
      </header>

      <div className="legal-card">
        <section className="legal-section">
          <h2>1. הסכמה לתנאים</h2>
          <p>
            השימוש באתר <strong>תיאטרונית — רונית לוז</strong> ({SITE_URL}) כפוף לתנאי השימוש המפורטים להלן ול
            <Link href="/privacy" style={{ textDecoration: 'underline', color: 'var(--c-primary-700)' }}>
              מדיניות הפרטיות
            </Link>
            . הגלישה באתר מהווה הסכמה לתנאים אלה.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. אופי האתר והשירותים</h2>
          <p>
            האתר משמש כאתר תדמית ומידע על ההצגות, ההרצאות, המופעים והסדנאות של תיאטרונית — רונית לוז. האתר אינו מבצע סליקה או מכירה מקוונת; כל הזמנה, תמחור, מועד וביטול מתואמים ומוסכמים ישירות מול רונית לוז.
          </p>
          <p>
            המידע באתר (תיאורי הצגות, תמונות, סרטונים והמלצות) מובא לצורכי היכרות והתרשמות ועשוי להתעדכן מעת לעת.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. קניין רוחני וזכויות יוצרים</h2>
          <p>
            כל הזכויות בתכני האתר — לרבות שם המותג ״תיאטרונית״, טקסטים, תסריטים, עיצוב, תמונות, סרטונים, בובות ולוגו — שמורות בלעדית לרונית לוז (אלא אם צוין אחרת). אין להעתיק, לשכפל, להפיץ, לפרסם או לעשות שימוש מסחרי כלשהו בתכני האתר ללא אישור מראש ובכתב.
          </p>
        </section>

        <section className="legal-section">
          <h2>4. קישורים לאתרים ושירותים חיצוניים</h2>
          <p>
            האתר כולל קישורים והטמעות משירותים חיצוניים (כגון YouTube, WhatsApp ו-Facebook). שירותים אלו פועלים תחת תנאי השימוש ומדיניות הפרטיות שלהם, ואיננו אחראים לתכנים או לפעילותם.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. הגבלת אחריות</h2>
          <p>
            אנו עושים מאמץ לשמור על זמינות ודיוק המידע באתר, אולם השימוש באתר הוא כפי שהוא (AS-IS) ואיננו אחראים לכל נזק ישיר או עקיף שייגרם כתוצאה מתקלות טכניות זמניות או מהסתמכות על מידע באתר.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. דין וסמכות שיפוט</h2>
          <p>
            על תנאי שימוש אלה ועל כל מחלוקת הנובעת מהשימוש באתר יחולו דיני מדינת ישראל בלבד, וסמכות השיפוט הבלעדית נתונה לבתי המשפט המוסמכים בישראל.
          </p>
        </section>

        <section className="legal-section">
          <h2>7. יצירת קשר</h2>
          <div className="legal-contact-box">
            <div><strong>תיאטרונית — רונית לוז</strong></div>
            <div>
              <strong>טלפון:</strong>{' '}
              <a href={CONTACT.phoneHref}>{CONTACT.phoneDisplay}</a>
            </div>
            <div>
              <strong>דוא״ל:</strong>{' '}
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
