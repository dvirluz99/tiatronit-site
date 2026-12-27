'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const FILTER_OPTIONS = [
  { key: 'all', label: 'הכל' },
  { key: 'category', label: 'קטגוריות וסדנאות' },
  { key: 'kids', label: 'ילדים' },
  { key: 'youth', label: 'בני נוער' },
  { key: 'adults', label: 'מבוגרים וגיל שלישי' },
];

const BADGE_LABEL = {
  category: 'קטגוריה',
  workshop: 'סדנא',
  kids: 'ילדים',
  youth: 'בני נוער',
  adults: 'מבוגרים',
};

function matchesFilter(card, filterKey) {
  if (filterKey === 'all') return true;
  if (filterKey === 'category') return Boolean(card.isCategory || card.isWorkshop);
  return card.category === filterKey;
}

export default function HomeCatalog({ cards = [] }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const availableFilters = useMemo(() => {
    return FILTER_OPTIONS.filter((opt) => {
      if (opt.key === 'all') return true;
      return cards.some((c) => matchesFilter(c, opt.key));
    });
  }, [cards]);

  const filteredCards = useMemo(
    () => cards.filter((c) => matchesFilter(c, activeFilter)),
    [cards, activeFilter],
  );

  return (
    <>
      {availableFilters.length > 2 && (
        <div className="catalog-filters" role="tablist" aria-label="סינון הצגות וסדנאות לפי קהל יעד">
          {availableFilters.map((opt) => {
            const active = activeFilter === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`catalog-filter-pill${active ? ' is-active' : ''}`}
                onClick={() => setActiveFilter(opt.key)}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      )}

      <div className="continer_main_for_all">
        {filteredCards.map((card) => {
          const importanceClass = card.priority === 'featured' ? 'importance-recommended' : '';
          const tag = card.isCategory
            ? BADGE_LABEL.category
            : card.isWorkshop
              ? BADGE_LABEL.workshop
              : BADGE_LABEL[card.category] || '';

          return (
            <div key={card.key} className={`div_card ${importanceClass}`}>
              <Link href={card.href} aria-label={card.title}>
                <figure>
                  {tag && <span className="card-meta-tag">{tag}</span>}
                  {card.mainImg ? (
                    <Image
                      src={card.mainImg}
                      alt={card.title}
                      className="img_for_card"
                      width={500}
                      height={625}
                      sizes="(max-width: 640px) 48vw, (max-width: 1024px) 31vw, 280px"
                    />
                  ) : null}
                  <figcaption className={card.priority === 'featured' ? 'caption-highlight' : ''}>
                    {card.title}
                  </figcaption>
                </figure>
              </Link>
            </div>
          );
        })}
      </div>
    </>
  );
}
