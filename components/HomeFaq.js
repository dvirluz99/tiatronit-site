'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from './HomeFaq.module.css';
import ScrollReveal from './ScrollReveal';
import { HOME_FAQ_ITEMS } from '../lib/seo';

export default function HomeFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className={styles.section} aria-labelledby="home-faq-title">
      <ScrollReveal className={styles.header}>
        <span className="cards-eyebrow">שאלות ותשובות</span>
        <h2 id="home-faq-title" className={styles.title}>
          שאלות נפוצות על הצגות וסדנאות
        </h2>
        <div className="cards-divider" aria-hidden="true"></div>
      </ScrollReveal>

      <div className={styles.list}>
        {HOME_FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className={`${styles.item} ${isOpen ? styles.itemOpen : ''}`}
            >
              <button
                type="button"
                className={styles.trigger}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
              >
                <span className={styles.question}>{item.q}</span>
                <span className={styles.icon} aria-hidden="true">
                  <i className="fas fa-chevron-down"></i>
                </span>
              </button>
              <div className={styles.panel}>
                <div className={styles.panelInner}>
                  <p className={styles.answer}>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.ctaWrap}>
        <p className={styles.ctaHint}>יש לכם שאלה נוספת או רוצים להתייעץ על התאמת הצגה?</p>
        <Link href="/contact" className="cta-button invitation-button">
          דברו עם רונית לוז
        </Link>
      </div>
    </section>
  );
}
