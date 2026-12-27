'use client';

import { useEffect, useRef } from 'react';

/**
 * Wraps children in an element that fades/slides in when it enters the viewport.
 * Uses IntersectionObserver — no external libs.
 *
 * Props:
 *   variant   — "fade" | "up" (default) | "slide-right" | "slide-left" | "scale"
 *   delay     — ms to wait before revealing (staggers children)
 *   as        — tag to render (default: div)
 *   once      — reveal only first time (default true)
 *   immediate — render visible immediately on SSR (critical for above-the-fold LCP)
 */
export default function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  as: Tag = 'div',
  once = true,
  immediate = false,
  className = '',
  style = {},
  ...rest
}) {
  const ref = useRef(null);

  useEffect(() => {
    if (immediate) return;
    const el = ref.current;
    if (!el) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      el.classList.add('is-visible');
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay > 0) el.style.transitionDelay = `${delay}ms`;
            el.classList.add('is-visible');
            if (once) io.unobserve(el);
          } else if (!once) {
            el.classList.remove('is-visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' },
    );

    io.observe(el);
    return () => io.disconnect();
  }, [delay, once, immediate]);

  const revealAttr = variant === 'up' ? '' : variant;
  const combinedClass = immediate ? `${className} is-visible`.trim() : className;

  return (
    <Tag
      ref={ref}
      className={combinedClass}
      style={style}
      data-reveal={immediate ? undefined : revealAttr}
      {...rest}
    >
      {children}
    </Tag>
  );
}
