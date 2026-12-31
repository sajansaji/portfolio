'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

type ScrollWordHighlightProps = {
  text: string;
  className?: string;
};

/**
 * Scroll-linked word-by-word opacity reveal inspired by Amaterasu's
 * PersonalPerspectives reading progression.
 */
export default function ScrollWordHighlight({
  text,
  className,
}: ScrollWordHighlightProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const words = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (words.length === 0) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      for (const w of words) w.style.opacity = '1';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Start lighting words as paragraph enters lower 85% of viewport; finish by upper 35%
      const start = vh * 0.88;
      const end = vh * 0.42;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(start - end, 1)));

      const total = words.length;
      for (let i = 0; i < total; i++) {
        const wordStart = (i / total) * 0.85;
        const wordEnd = wordStart + 0.2;
        const local = Math.min(1, Math.max(0, (progress - wordStart) / (wordEnd - wordStart)));
        const opacity = 0.28 + local * 0.72;
        words[i].style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [text]);

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={cn(className)}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          ref={(el) => {
            wordRefs.current[idx] = el;
          }}
          className="transition-opacity duration-150 motion-reduce:!opacity-100"
          style={{ opacity: 0.28 }}
        >
          {word}
          {idx < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
}
