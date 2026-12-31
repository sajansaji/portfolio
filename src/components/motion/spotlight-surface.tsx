'use client';

import { useRef, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type SpotlightSurfaceProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Wraps a card surface to render subtle cursor-tracking inner illumination
 * and an edge-lit gold border rim without triggering React re-renders.
 */
export default function SpotlightSurface({
  children,
  className,
}: SpotlightSurfaceProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(1)}px`);
    el.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(1)}px`);
    el.style.setProperty('--spot-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spot-opacity', '0');
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn('spotlight-surface relative h-full', className)}
    >
      {children}
      {/* Subtle inner radial illumination */}
      <div
        aria-hidden="true"
        className="spotlight-fill pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
      />
      {/* Subtle 1px illuminated gold border rim */}
      <div
        aria-hidden="true"
        className="spotlight-border pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
      />
    </div>
  );
}
