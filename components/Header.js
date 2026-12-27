'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import SideMenu from './SideMenu';

const DESKTOP_NAV_LINKS = [
  { href: '/', label: 'דף הבית' },
  { href: '/#shows-grid', label: 'הצגות וסדנאות' },
  { href: '/puppets', label: 'על הבובות' },
  { href: '/about', label: 'קצת עלי' },
  { href: '/testimonials', label: 'המלצות' },
];

export default function Header({ homePageStructure, showData, categories }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const closeMenu = () => setIsOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.touchAction = '';
    }

    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      document.body.style.touchAction = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  return (
    <>
      <header className={`site-header${scrolled ? ' site-header--scrolled' : ''}`}>
        <div className="continer_header">
          <div className="header-start">
            <button
              type="button"
              className="hamburger-btn"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'סגור תפריט' : 'פתח תפריט'}
              aria-expanded={isOpen}
              aria-controls="site-side-menu"
            >
              {isOpen ? (
                <i className="fas fa-times" aria-hidden="true"></i>
              ) : (
                <i className="fas fa-bars" aria-hidden="true"></i>
              )}
            </button>

            <Link href="/" className="header-brand" onClick={closeMenu}>
              <Image
                src="/logo2.jpeg"
                alt="לוגו תיאטרונית — רונית לוז"
                width={52}
                height={52}
                className="img_item_header"
                priority
              />
              <span className="header-brand-text">
                <span className="header-title">תיאטרונית</span>
                <span className="header-tagline">רונית לוז · תיאטרון בובות</span>
              </span>
            </Link>
          </div>

          <nav className="desktop-nav" aria-label="ניווט ראשי">
            {DESKTOP_NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : !item.href.startsWith('/#') && pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`desktop-nav-link${isActive ? ' is-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-end">
            <Link
              href="/contact"
              className={`header-cta${pathname === '/contact' ? ' is-active' : ''}`}
              onClick={closeMenu}
            >
              צרו קשר
            </Link>
          </div>
        </div>
      </header>

      <SideMenu
        isOpen={isOpen}
        closeMenu={closeMenu}
        homePageStructure={homePageStructure}
        showData={showData}
        categories={categories}
      />
    </>
  );
}
