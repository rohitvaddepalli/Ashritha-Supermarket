'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface EditorialRevealProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

export function EditorialReveal({
  children,
  delayMs = 0,
  className = '',
}: EditorialRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const checkVisibility = () => {
      const rect = node.getBoundingClientRect();
      // Reveal when entering viewport OR already scrolled past during fast jumps
      if (rect.top < window.innerHeight * 0.96 || rect.bottom <= 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkVisibility()) {
      return;
    }

    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px 40px 0px' },
    );

    const onScroll = () => {
      if (checkVisibility()) {
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    observer.observe(node);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`reveal-block ${className}`}
    >
      {children}
    </div>
  );
}
