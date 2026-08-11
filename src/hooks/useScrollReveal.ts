import { useEffect, useRef } from 'react';

/**
 * Adds the `is-visible` class to any element with the `reveal` class when it
 * scrolls into view. Supports an optional stagger via `data-reveal-delay`
 * (milliseconds). Re-runs whenever `deps` change so dynamically rendered
 * content is picked up.
 */
export function useScrollReveal(deps: unknown[] = []) {
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.is-visible)'));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const delay = el.dataset.revealDelay ? parseInt(el.dataset.revealDelay, 10) : 0;
            window.setTimeout(() => el.classList.add('is-visible'), delay);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );
    observerRef.current = observer;
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
