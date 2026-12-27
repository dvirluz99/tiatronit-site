'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './CookieBanner.module.css';

const CONSENT_KEY = 'tiatronit_cookie_notice_v1';
const CHANGE_EVENT = 'tiatronit-cookie-change';

function subscribe(callback) {
  window.addEventListener(CHANGE_EVENT, callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener(CHANGE_EVENT, callback);
    window.removeEventListener('storage', callback);
  };
}

function getClientSnapshot() {
  try {
    return localStorage.getItem(CONSENT_KEY) === 'accepted';
  } catch {
    return true;
  }
}

function getServerSnapshot() {
  // Hidden on SSR so no flash before client hydration
  return true;
}

export default function CookieBanner() {
  const pathname = usePathname();
  const accepted = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);

  if (accepted || pathname?.startsWith('/admin')) return null;

  const accept = () => {
    try {
      localStorage.setItem(CONSENT_KEY, 'accepted');
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // ignore
    }
  };

  return (
    <aside
      className={styles.banner}
      role="region"
      aria-label="הודעת עוגיות ופרטיות"
    >
      <p className={styles.text}>
        האתר משתמש בעוגיות ובאחסון מקומי חיוני לתפעול תקין, שמירת העדפות נגישות והצגת סרטונים מוטמעים. המשך הגלישה מהווה הסכמה ל
        <Link href="/privacy" className={styles.link}>
          מדיניות הפרטיות
        </Link>
        {' '}ול
        <Link href="/terms" className={styles.link}>
          תנאי השימוש
        </Link>
        .
      </p>
      <button type="button" onClick={accept} className={styles.btn}>
        הבנתי, מאשר/ת
      </button>
    </aside>
  );
}
