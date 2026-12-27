'use client';

import { usePathname } from 'next/navigation';
import { CONTACT } from '../lib/seo';
import styles from './FloatingWhatsApp.module.css';

export default function FloatingWhatsApp() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) return null;

  return (
    <a
      href={CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.fab}
      aria-label="שליחת הודעה בוואטסאפ לתיאטרונית"
      title="דברו איתי בוואטסאפ"
    >
      <i className="fab fa-whatsapp" aria-hidden="true"></i>
    </a>
  );
}
