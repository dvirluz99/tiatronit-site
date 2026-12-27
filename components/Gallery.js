'use client';

import { useEffect } from 'react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';

export default function Gallery({ images, title = 'גלריית תיאטרונית' }) {
  useEffect(() => {
    Fancybox.bind('[data-fancybox="gallery"]', {
      loop: true,
    });

    return () => {
      Fancybox.destroy();
    };
  }, []);

  if (!Array.isArray(images) || images.length === 0) return null;

  return (
    <div className="gallery-grid">
      {images.map((src, index) => (
        <a
          key={`${src}-${index}`}
          href={src}
          data-fancybox="gallery"
          aria-label={`הגדלת תמונה ${index + 1} מתוך ${title}`}
        >
          <img
            src={src}
            alt={`${title} — תמונה ${index + 1}`}
            loading="lazy"
            decoding="async"
          />
        </a>
      ))}
    </div>
  );
}
