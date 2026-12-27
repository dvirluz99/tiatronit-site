import Link from 'next/link';
import Image from 'next/image';
import { CONTACT } from '../lib/seo';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Link href="/" className="footer-brand-link">
            <Image
              src="/logo2.jpeg"
              alt="לוגו תיאטרונית — רונית לוז"
              width={48}
              height={48}
              className="footer-logo"
            />
            <div>
              <span className="footer-brand-name">תיאטרונית — רונית לוז</span>
              <p className="footer-brand-desc">
                תיאטרון בובות רגשי–חברתי ובובותרפיה. הצגות ערכיות, מופעים וסדנאות לכל הגילאים ברחבי הארץ.
              </p>
            </div>
          </Link>
        </div>

        <nav className="footer-nav" aria-label="קישורים מהירים">
          <h2 className="footer-heading">ניווט באתר</h2>
          <ul className="footer-nav-list">
            <li><Link href="/">דף הבית</Link></li>
            <li><Link href="/#shows-grid">הסדנאות וההצגות</Link></li>
            <li><Link href="/puppets">לימדו על הבובות</Link></li>
            <li><Link href="/about">קצת עלי</Link></li>
            <li><Link href="/testimonials">המלצות חמות</Link></li>
            <li><Link href="/contact">יצירת קשר</Link></li>
          </ul>
        </nav>

        <div className="footer-contact">
          <h2 className="footer-heading">דברו איתי</h2>
          <ul className="contact-links-list">
            <li className="contact-item">
              <a href={CONTACT.phoneHref}>
                <i className="fas fa-phone" aria-hidden="true"></i>
                <span>{CONTACT.phoneDisplay}</span>
              </a>
            </li>
            <li className="contact-item">
              <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-whatsapp" aria-hidden="true"></i>
                <span>וואטסאפ</span>
              </a>
            </li>
            <li className="contact-item">
              <a href={`mailto:${CONTACT.email}`} target="_blank" rel="noopener noreferrer">
                <i className="fas fa-envelope" aria-hidden="true"></i>
                <span>{CONTACT.email}</span>
              </a>
            </li>
            <li className="contact-item">
              <a href={CONTACT.facebookUrl} target="_blank" rel="noopener noreferrer">
                <i className="fab fa-facebook" aria-hidden="true"></i>
                <span>פייסבוק</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <nav className="footer-legal-links" aria-label="מידע משפטי ונגישות">
          <Link href="/accessibility">הצהרת נגישות</Link>
          <span aria-hidden="true">·</span>
          <Link href="/privacy">מדיניות פרטיות</Link>
          <span aria-hidden="true">·</span>
          <Link href="/terms">תנאי שימוש</Link>
        </nav>
        <p className="footer-copyright">© {year} תיאטרונית — רונית לוז. כל הזכויות שמורות.</p>
      </div>
    </footer>
  );
}
