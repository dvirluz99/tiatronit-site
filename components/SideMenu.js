'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { CONTACT } from '../lib/seo';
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
        aria-hidden={!isOpen}
        className={`${styles.nav} ${isOpen ? styles.open : ''}`}
      >
        <div className={styles.drawerHeader}>
          <Link href="/" className={styles.drawerBrand} onClick={closeMenu} tabIndex={isOpen ? 0 : -1}>
            <Image
              src="/logo2.jpeg"
              alt="תיאטרונית"
              width={40}
              height={40}
              className={styles.drawerLogo}
            />
            <span className={styles.drawerBrandText}>
              <span className={styles.drawerTitle}>תיאטרונית</span>
              <span className={styles.drawerSubtitle}>רונית לוז · תיאטרון בובות</span>
            </span>
          </Link>

          <button
            type="button"
            className={styles.closeBtn}
            onClick={closeMenu}
            aria-label="סגור תפריט"
            tabIndex={isOpen ? 0 : -1}
          >
            <i className="fas fa-times" aria-hidden="true"></i>
          </button>
        </div>

        <div className={styles.scrollContainer}>
          <Link
            href="/"
            className={`${styles.link} ${isActive('/') ? styles.linkActive : ''}`}
            onClick={closeMenu}
            tabIndex={isOpen ? 0 : -1}
          >
            <i className={`fas fa-home ${styles.linkIcon}`} aria-hidden="true"></i>
            <span>דף הבית</span>
          </Link>
          <Link
            href="/about"
            className={`${styles.link} ${isActive('/about') ? styles.linkActive : ''}`}
            onClick={closeMenu}
            tabIndex={isOpen ? 0 : -1}
          >
            <i className={`fas fa-heart ${styles.linkIcon}`} aria-hidden="true"></i>
            <span>קצת עלי</span>
          </Link>
          <Link
            href="/puppets"
            className={`${styles.link} ${isActive('/puppets') ? styles.linkActive : ''}`}
            onClick={closeMenu}
            tabIndex={isOpen ? 0 : -1}
          >
            <i className={`fas fa-theater-masks ${styles.linkIcon}`} aria-hidden="true"></i>
            <span>לימדו על הבובות</span>
          </Link>

          <hr className={styles.divider} />
          <span className={styles.sectionLabel}>הצגות וסדנאות</span>

          {kidsShows.length > 0 && (
            <>
              <button
                type="button"
                className={`${styles.accordionBtn} ${openSection === 'kids' ? styles.accordionBtnOpen : ''}`}
                onClick={() => toggleSection('kids')}
                aria-expanded={openSection === 'kids'}
                tabIndex={isOpen ? 0 : -1}
              >
                <span className={styles.accordionTitle}>
                  <span>הצגות לילדים</span>
                  <span className={styles.countBadge}>{kidsShows.length}</span>
                </span>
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
                      tabIndex={isOpen && openSection === 'kids' ? 0 : -1}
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
                className={`${styles.accordionBtn} ${openSection === 'adults' ? styles.accordionBtnOpen : ''}`}
                onClick={() => toggleSection('adults')}
                aria-expanded={openSection === 'adults'}
                tabIndex={isOpen ? 0 : -1}
              >
                <span className={styles.accordionTitle}>
                  <span>מבוגרים וגיל שלישי</span>
                  <span className={styles.countBadge}>{adultsShows.length}</span>
                </span>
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
                      tabIndex={isOpen && openSection === 'adults' ? 0 : -1}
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
                className={`${styles.accordionBtn} ${openSection === 'youth' ? styles.accordionBtnOpen : ''}`}
                onClick={() => toggleSection('youth')}
                aria-expanded={openSection === 'youth'}
                tabIndex={isOpen ? 0 : -1}
              >
                <span className={styles.accordionTitle}>
                  <span>הצגות לנוער</span>
                  <span className={styles.countBadge}>{youthShows.length}</span>
                </span>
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
                      tabIndex={isOpen && openSection === 'youth' ? 0 : -1}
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
                className={`${styles.accordionBtn} ${openSection === 'categories' ? styles.accordionBtnOpen : ''}`}
                onClick={() => toggleSection('categories')}
                aria-expanded={openSection === 'categories'}
                tabIndex={isOpen ? 0 : -1}
              >
                <span className={styles.accordionTitle}>
                  <span>קטגוריות וסדנאות</span>
                  <span className={styles.countBadge}>{categoryLinks.length}</span>
                </span>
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
                      tabIndex={isOpen && openSection === 'categories' ? 0 : -1}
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
            tabIndex={isOpen ? 0 : -1}
          >
            <i className={`fas fa-star ${styles.linkIcon}`} aria-hidden="true"></i>
            <span>המלצות חמות</span>
          </Link>
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.bottomActions}>
            <Link
              href="/contact"
              className={`${styles.link} ${styles.contactBtn}`}
              onClick={closeMenu}
              tabIndex={isOpen ? 0 : -1}
            >
              צרו קשר
            </Link>
            <a
              href={CONTACT.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.quickBtn} ${styles.quickWhatsapp}`}
              aria-label="וואטסאפ"
              tabIndex={isOpen ? 0 : -1}
            >
              <i className="fab fa-whatsapp" aria-hidden="true"></i>
            </a>
            <a
              href={CONTACT.phoneHref}
              className={`${styles.quickBtn} ${styles.quickPhone}`}
              aria-label="שיחת טלפון"
              tabIndex={isOpen ? 0 : -1}
            >
              <i className="fas fa-phone" aria-hidden="true"></i>
            </a>
          </div>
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
