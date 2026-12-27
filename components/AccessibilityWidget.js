'use client';

import { useState, useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './AccessibilityWidget.module.css';

const STORAGE_KEY = 'tiatronit_a11y_prefs_v1';
const CHANGE_EVENT = 'tiatronit-a11y-change';

const DEFAULT_PREFS = {
  font: 0, // 0, 1, 2, 3
  contrast: false,
  grayscale: false,
  links: false,
  readable: false,
  pause: false,
  cursor: false,
};

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_PREFS);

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
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

function applyPrefsToDom(prefs) {
  const root = document.documentElement;
  if (prefs.font > 0) root.setAttribute('data-a11y-font', String(prefs.font));
  else root.removeAttribute('data-a11y-font');

  if (prefs.contrast) root.setAttribute('data-a11y-contrast', 'high');
  else root.removeAttribute('data-a11y-contrast');

  if (prefs.grayscale) root.setAttribute('data-a11y-grayscale', 'true');
  else root.removeAttribute('data-a11y-grayscale');

  if (prefs.links) root.setAttribute('data-a11y-links', 'true');
  else root.removeAttribute('data-a11y-links');

  if (prefs.readable) root.setAttribute('data-a11y-readable', 'true');
  else root.removeAttribute('data-a11y-readable');

  if (prefs.pause) root.setAttribute('data-a11y-pause', 'true');
  else root.removeAttribute('data-a11y-pause');

  if (prefs.cursor) root.setAttribute('data-a11y-cursor', 'big');
  else root.removeAttribute('data-a11y-cursor');
}

export default function AccessibilityWidget() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef(null);

  const rawPrefs = useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
  let prefs = DEFAULT_PREFS;
  try {
    prefs = { ...DEFAULT_PREFS, ...JSON.parse(rawPrefs) };
  } catch {
    prefs = DEFAULT_PREFS;
  }

  useEffect(() => {
    applyPrefsToDom(prefs);
  });

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  if (pathname?.startsWith('/admin')) return null;

  const updatePrefs = (updater) => {
    const next = typeof updater === 'function' ? updater(prefs) : { ...prefs, ...updater };
    applyPrefsToDom(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(CHANGE_EVENT));
    } catch {
      // ignore storage errors
    }
  };

  const resetAll = () => {
    updatePrefs(DEFAULT_PREFS);
  };

  const hasActive =
    prefs.font > 0 ||
    prefs.contrast ||
    prefs.grayscale ||
    prefs.links ||
    prefs.readable ||
    prefs.pause ||
    prefs.cursor;

  return (
    <div className={styles.root}>
      <button
        ref={triggerRef}
        type="button"
        className={`${styles.trigger} ${hasActive ? styles.triggerActive : ''}`}
        onClick={() => setIsOpen((v) => !v)}
        aria-expanded={isOpen}
        aria-controls="a11y-panel"
        aria-label="תפריט נגישות"
        title="תפריט נגישות"
      >
        <i className="fas fa-universal-access" aria-hidden="true"></i>
      </button>

      {isOpen && (
        <div
          id="a11y-panel"
          role="dialog"
          aria-label="כלי נגישות"
          className={styles.panel}
        >
          <div className={styles.header}>
            <h2 className={styles.title}>כלי נגישות</h2>
            <button
              type="button"
              className={styles.closeBtn}
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="סגור תפריט נגישות"
            >
              <i className="fas fa-times" aria-hidden="true"></i>
            </button>
          </div>

          <div className={styles.fontRow}>
            <span className={styles.fontLabel}>גודל טקסט</span>
            <div className={styles.fontBtns}>
              <button
                type="button"
                className={styles.fontBtn}
                onClick={() => updatePrefs((p) => ({ ...p, font: Math.max(0, p.font - 1) }))}
                disabled={prefs.font === 0}
                aria-label="הקטנת טקסט"
              >
                א-
              </button>
              <span className={styles.fontValue} aria-live="polite">
                {prefs.font === 0 ? 'רגיל' : `+${prefs.font}`}
              </span>
              <button
                type="button"
                className={styles.fontBtn}
                onClick={() => updatePrefs((p) => ({ ...p, font: Math.min(3, p.font + 1) }))}
                disabled={prefs.font === 3}
                aria-label="הגדלת טקסט"
              >
                א+
              </button>
            </div>
          </div>

          <div className={styles.grid}>
            <button
              type="button"
              className={`${styles.option} ${prefs.contrast ? styles.optionActive : ''}`}
              aria-pressed={prefs.contrast}
              onClick={() => updatePrefs((p) => ({ ...p, contrast: !p.contrast }))}
            >
              <i className="fas fa-adjust" aria-hidden="true"></i>
              <span>ניגודיות גבוהה</span>
            </button>

            <button
              type="button"
              className={`${styles.option} ${prefs.grayscale ? styles.optionActive : ''}`}
              aria-pressed={prefs.grayscale}
              onClick={() => updatePrefs((p) => ({ ...p, grayscale: !p.grayscale }))}
            >
              <i className="fas fa-tint-slash" aria-hidden="true"></i>
              <span>גווני אפור</span>
            </button>

            <button
              type="button"
              className={`${styles.option} ${prefs.links ? styles.optionActive : ''}`}
              aria-pressed={prefs.links}
              onClick={() => updatePrefs((p) => ({ ...p, links: !p.links }))}
            >
              <i className="fas fa-link" aria-hidden="true"></i>
              <span>הדגשת קישורים</span>
            </button>

            <button
              type="button"
              className={`${styles.option} ${prefs.readable ? styles.optionActive : ''}`}
              aria-pressed={prefs.readable}
              onClick={() => updatePrefs((p) => ({ ...p, readable: !p.readable }))}
            >
              <i className="fas fa-font" aria-hidden="true"></i>
              <span>גופן קריא</span>
            </button>

            <button
              type="button"
              className={`${styles.option} ${prefs.pause ? styles.optionActive : ''}`}
              aria-pressed={prefs.pause}
              onClick={() => updatePrefs((p) => ({ ...p, pause: !p.pause }))}
            >
              <i className="fas fa-pause-circle" aria-hidden="true"></i>
              <span>עצירת אנימציות</span>
            </button>

            <button
              type="button"
              className={`${styles.option} ${prefs.cursor ? styles.optionActive : ''}`}
              aria-pressed={prefs.cursor}
              onClick={() => updatePrefs((p) => ({ ...p, cursor: !p.cursor }))}
            >
              <i className="fas fa-mouse-pointer" aria-hidden="true"></i>
              <span>סמן מוגדל</span>
            </button>
          </div>

          <div className={styles.footer}>
            <button
              type="button"
              className={styles.resetBtn}
              onClick={resetAll}
              disabled={!hasActive}
            >
              איפוס הגדרות
            </button>
            <Link
              href="/accessibility"
              className={styles.statementLink}
              onClick={() => setIsOpen(false)}
            >
              הצהרת נגישות
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
