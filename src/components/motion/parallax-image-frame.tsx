'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type ParallaxImageFrameProps = {
  children: ReactNode;
  className?: string;
  /** Maximum vertical shift in pixels as the frame travels across the viewport */
  offset?: number;
};

/**
 * Applies smooth GPU-accelerated vertical parallax to an image container
 * as its card scrolls through the viewport.
 */
export function ParallaxImageFrame({
  children,
  className,
  offset = 18,
}: ParallaxImageFrameProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Normalized progress from -1 (below viewport) to +1 (above viewport)
      const progress = Math.max(
        -1,
        Math.min(1, (vh / 2 - (rect.top + rect.height / 2)) / (vh / 2 + rect.height / 2))
      );
      const y = progress * offset;
      inner.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(1.16)`;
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
  }, [offset]);

  return (
    <div ref={outerRef} className={cn('relative overflow-hidden', className)}>
      <div
        ref={innerRef}
        className="absolute inset-0 will-change-transform motion-reduce:transform-none"
        style={{ transform: 'translate3d(0, 0px, 0) scale(1.16)' }}
      >
        {children}
      </div>
    </div>
  );
}
