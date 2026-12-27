import Link from 'next/link';

export const metadata = {
  title: 'העמוד לא נמצא',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-card">
        <span className="cards-eyebrow">שגיאה 404</span>
        <h1 className="not-found-title">העמוד שחיפשתם לא נמצא</h1>
        <p className="not-found-text">
          ייתכן שהקישור ישן או שהעמוד עבר לכתובת חדשה. תוכלו לחזור לדף הבית ולצפות בכל ההצגות והסדנאות של תיאטרונית.
        </p>
        <div className="not-found-actions">
          <Link href="/" className="cta-button invitation-button">
            חזרה לדף הבית
          </Link>
          <Link href="/contact" className="cta-button">
            ליצירת קשר
          </Link>
        </div>
      </div>
    </main>
  );
}
