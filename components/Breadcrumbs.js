import Link from 'next/link';
import styles from './Breadcrumbs.module.css';

export default function Breadcrumbs({ items = [] }) {
  if (!Array.isArray(items) || items.length < 2) return null;

  return (
    <nav className={styles.nav} aria-label="פירורי לחם">
      <ol className={styles.list}>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.href}-${idx}`} className={styles.item}>
              {isLast ? (
                <span className={styles.current} aria-current="page">
                  {item.name}
                </span>
              ) : (
                <>
                  <Link href={item.href} className={styles.link}>
                    {item.name}
                  </Link>
                  <span className={styles.sep} aria-hidden="true">/</span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
