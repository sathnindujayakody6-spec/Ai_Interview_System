import { useEffect, useRef } from 'react';

/**
 * A lightweight hook that automatically observes elements with the '.reveal-on-scroll' class
 * and appends '.reveal-active' when they enter the viewport.
 */
export default function useScrollReveal() {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            // Unobserve after animating once to lock the state
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.05, // Trigger as soon as 5% of the element is visible
        rootMargin: '0px 0px -40px 0px', // Trigger slightly before it enters the viewport
      }
    );

    if (containerRef.current) {
      const elements = containerRef.current.querySelectorAll('.reveal-on-scroll');
      elements.forEach((el) => observer.observe(el));
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return containerRef;
}
