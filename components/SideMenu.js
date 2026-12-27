'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './SideMenu.module.css';

export default function SideMenu({
  isOpen,
  closeMenu,
  homePageStructure = [],
  showData = {},
  categories = {},
}) {
  const [openSection, setOpenSection] = useState('');
  const pathname = usePathname();

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? '' : section);
  };

  // Prefer v2 categories directly (canonical /category/[id], zero redirects).
  // Fall back to legacy collections only if categories_v2 is empty.
  const categoriesList = Object.values(categories || {});
  const categoryLinks =
    categoriesList.length > 0
      ? categoriesList
      : (homePageStructure || []).filter((item) => item.type === 'collection');

  const allShowsArray = Object.values(showData || {});

  const kidsShows = allShowsArray.filter((show) => show.category === 'kids');
  const adultsShows = allShowsArray.filter((show) => show.category === 'adults');
  const youthShows = allShowsArray.filter((show) => show.category === 'youth');

  const isActive = (href) =>
    href === '/' ? pathname === '/' : pathname === href || pathname?.startsWith(`${href}/`);

  return (
    <>
      <nav
        id="site-side-menu"
        aria-label="תפריט ניווט צדדי"
        className={`${styles.nav} ${isOpen ? styles.open : ''}`}
      >
        <div className={styles.scrollContainer}>
          <Link
            href="/"
            className={`${styles.link} ${isActive('/') ? styles.linkActive : ''}`}
            onClick={closeMenu}
          >
            דף הבית
          </Link>
          <Link
            href="/about"
            className={`${styles.link} ${isActive('/about') ? styles.linkActive : ''}`}
            onClick={closeMenu}
          >
            קצת עלי
          </Link>

          <hr className={styles.divider} />

          <Link
            href="/puppets"
            className={`${styles.link} ${isActive('/puppets') ? styles.linkActive : ''}`}
            onClick={closeMenu}
          >
            לימדו על הבובות
          </Link>

          <hr className={styles.divider} />

          {kidsShows.length > 0 && (
            <>
              <button
                type="button"
                className={styles.accordionBtn}
                onClick={() => toggleSection('kids')}
                aria-expanded={openSection === 'kids'}
              >
                <span>הצגות לילדים</span>
                <i
                  className={`fas fa-chevron-down ${styles.arrow} ${openSection === 'kids' ? styles.rotate : ''}`}
                  aria-hidden="true"
                ></i>
              </button>
              <div className={`${styles.submenu} ${openSection === 'kids' ? styles.submenuOpen : ''}`}>
                <div className={styles.submenuContent}>
                  {kidsShows.map((show) => (
                    <Link
                      key={show.id}
                      href={`/show/${show.id}`}
                      className={`${styles.subLink} ${pathname === `/show/${show.id}` ? styles.subLinkActive : ''}`}
                      onClick={closeMenu}
                    >
                      • {show.title}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          {adultsShows.length > 0 && (
            <>
              <button
                type="button"
                className={styles.accordionBtn}
                onClick={() => toggleSection('adults')}
                aria-expanded={openSection === 'adults'}
              >
                <span>מבוגרים וגיל שלישי</span>
                <i
                  className={`fas fa-chevron-down ${styles.arrow} ${openSection === 'adults' ? styles.rotate : ''}`}
                  aria-hidden="true"
                ></i>
              </button>
              <div className={`${styles.submenu} ${openSection === 'adults' ? styles.submenuOpen : ''}`}>
                <div className={styles.submenuContent}>
                  {adultsShows.map((show) => (
                    <Link
                      key={show.id}
                      href={`/show/${show.id}`}
                      className={`${styles.subLink} ${pathname === `/show/${show.id}` ? styles.subLinkActive : ''}`}
                      onClick={closeMenu}
                    >
                      • {show.title}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          {youthShows.length > 0 && (
            <>
              <button
                type="button"
                className={styles.accordionBtn}
                onClick={() => toggleSection('youth')}
                aria-expanded={openSection === 'youth'}
              >
                <span>הצגות לנוער</span>
                <i
                  className={`fas fa-chevron-down ${styles.arrow} ${openSection === 'youth' ? styles.rotate : ''}`}
                  aria-hidden="true"
                ></i>
              </button>
              <div className={`${styles.submenu} ${openSection === 'youth' ? styles.submenuOpen : ''}`}>
                <div className={styles.submenuContent}>
                  {youthShows.map((show) => (
                    <Link
                      key={show.id}
                      href={`/show/${show.id}`}
                      className={`${styles.subLink} ${pathname === `/show/${show.id}` ? styles.subLinkActive : ''}`}
                      onClick={closeMenu}
                    >
                      • {show.title}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          {categoryLinks.length > 0 && (
            <>
              <button
                type="button"
                className={styles.accordionBtn}
                onClick={() => toggleSection('categories')}
                aria-expanded={openSection === 'categories'}
              >
                <span>קטגוריות וסדנאות</span>
                <i
                  className={`fas fa-chevron-down ${styles.arrow} ${openSection === 'categories' ? styles.rotate : ''}`}
                  aria-hidden="true"
                ></i>
              </button>
              <div className={`${styles.submenu} ${openSection === 'categories' ? styles.submenuOpen : ''}`}>
                <div className={styles.submenuContent}>
                  {categoryLinks.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/category/${cat.id}`}
                      className={`${styles.subLink} ${pathname === `/category/${cat.id}` ? styles.subLinkActive : ''}`}
                      onClick={closeMenu}
                    >
                      • {cat.title}
                    </Link>
                  ))}
                </div>
              </div>
            </>
          )}

          <hr className={styles.divider} />

          <Link
            href="/testimonials"
            className={`${styles.link} ${isActive('/testimonials') ? styles.linkActive : ''}`}
            onClick={closeMenu}
          >
            המלצות
          </Link>

          <div style={{ minHeight: '60px' }}></div>
        </div>

        <div className={styles.bottomSection}>
          <Link href="/contact" className={`${styles.link} ${styles.contactBtn}`} onClick={closeMenu}>
            צרו קשר
          </Link>
        </div>
      </nav>

      {isOpen && (
        <div
          className={styles.backdrop}
          onClick={closeMenu}
          onTouchMove={(e) => e.preventDefault()}
        ></div>
      )}
    </>
  );
}
