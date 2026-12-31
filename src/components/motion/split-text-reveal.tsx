'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type SplitTextRevealProps = {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
  staggerMs?: number;
};

/**
 * Masked word-by-word slide-up + blur-to-sharp reveal inspired by
 * Shopify Editions and Amaterasu editorial heading transitions.
 */
export default function SplitTextReveal({
  text,
  className,
  as: Tag = 'h2',
  staggerMs = 65,
}: SplitTextRevealProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={cn(className)} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          aria-hidden="true"
          className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em] mr-[0.26em] last:mr-0"
        >
          <span
            style={{
              transitionDelay: `${idx * staggerMs}ms`,
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className={cn(
              'inline-block transition-[transform,opacity,filter] duration-700 will-change-[transform,opacity,filter] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none motion-reduce:blur-0',
              visible
                ? 'translate-y-0 opacity-100 blur-0'
                : 'translate-y-[110%] opacity-0 blur-[4px]'
            )}
          >
            {word}
          </span>
        </span>
      ))}
    </Tag>
  );
}
