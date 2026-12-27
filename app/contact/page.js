import Breadcrumbs from '../../components/Breadcrumbs';
import JsonLd from '../../components/JsonLd';
import {
  CONTACT,
  DEFAULT_OG_IMAGE,
  buildBreadcrumbJsonLd,
} from '../../lib/seo';

export const metadata = {
  title: 'יצירת קשר והזמנת הצגות וסדנאות',
  description:
    'צרו קשר עם רונית לוז (תיאטרונית) להזמנת הצגות תיאטרון בובות, מופעים לגיל השלישי, סדנאות לצוותי חינוך והורים. זמינים בטלפון 054-2043429, וואטסאפ ואימייל.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'יצירת קשר | תיאטרונית — רונית לוז',
    description:
      'להזמנת הצגות בובות, מופעים וסדנאות לכל הגילאים — דברו עם רונית לוז בוואטסאפ, טלפון או אימייל.',
    url: '/contact',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'יצירת קשר | תיאטרונית — רונית לוז',
    description:
      'להזמנת הצגות בובות, מופעים וסדנאות לכל הגילאים — דברו עם רונית לוז בוואטסאפ, טלפון או אימייל.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ContactPage() {
  const breadcrumbs = [
    { name: 'דף הבית', href: '/' },
    { name: 'יצירת קשר', href: '/contact' },
  ];

  return (
    <main className="continer_main_for_home">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <div className="contact-page-container">
        <Breadcrumbs items={breadcrumbs} />

        <div className="contact-header">
          <span className="cards-eyebrow">דברו איתי</span>
          <h1>יצירת קשר</h1>
          <p>
            אני כאן לכל שאלה, התייעצות, בקשה או הזמנת הצגה וסדנא.
            <br />
            אפשר לבחור את הדרך הנוחה לכם:
          </p>
        </div>

        <div className="contact-options-grid">
          <a
            href={CONTACT.whatsappUrl}
            className="contact-card whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp" aria-hidden="true"></i>
            <h2>שליחת הודעה בוואטסאפ</h2>
            <p>לשיחה מהירה ונוחה</p>
            <span className="contact-card-detail">{CONTACT.phoneDisplay}</span>
          </a>

          <a href={CONTACT.phoneHref} className="contact-card phone">
            <i className="fas fa-phone" aria-hidden="true"></i>
            <h2>שיחת טלפון</h2>
            <p>לתיאום ישיר ומיידי</p>
            <span className="contact-card-detail">{CONTACT.phoneDisplay}</span>
          </a>

          <a
            href={`mailto:${CONTACT.email}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card email"
          >
            <i className="far fa-envelope" aria-hidden="true"></i>
            <h2>שליחת אימייל</h2>
            <p>לפניות מפורטות או רשמיות</p>
            <span className="contact-card-detail">{CONTACT.email}</span>
          </a>

          <a
            href={CONTACT.facebookUrl}
            className="contact-card facebook"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-facebook-f" aria-hidden="true"></i>
            <h2>עמוד הפייסבוק</h2>
            <p>להישאר מעודכנים ולצפות בתמונות</p>
            <span className="contact-card-detail">רונית לוז — תיאטרונית</span>
          </a>
        </div>
      </div>
    </main>
  );
}
