'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type TraceDividerProps = {
  className?: string;
};

/**
 * Scroll-drawn gold signal-trace divider between sections, inspired by
 * Amaterasu's SVG stroke-dashoffset dividers and tailored to embedded hardware.
 */
export default function TraceDivider({ className }: TraceDividerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setDrawn(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn('container mx-auto px-4', className)}
    >
      <div className="relative flex items-center justify-center py-2">
        <svg
          viewBox="0 0 800 20"
          className="h-5 w-full max-w-4xl overflow-visible"
          fill="none"
        >
          {/* Subtle static guide trace */}
          <path
            d="M0 10 H365 L378 3 L392 17 L400 10 L408 3 L422 17 L435 10 H800"
            stroke="hsl(var(--border))"
            strokeOpacity="0.45"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
          {/* Left-side animated gold trace */}
          <path
            d="M400 10 L392 17 L378 3 L365 10 H0"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: drawn ? 0 : 1,
              transition: 'stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
          {/* Right-side animated gold trace */}
          <path
            d="M400 10 L408 3 L422 17 L435 10 H800"
            stroke="hsl(var(--primary))"
            strokeOpacity="0.55"
            strokeWidth="1.25"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            style={{
              strokeDasharray: 1,
              strokeDashoffset: drawn ? 0 : 1,
              transition: 'stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          />
          {/* Center registration diamond */}
          <rect
            x="396.5"
            y="6.5"
            width="7"
            height="7"
            rx="1"
            transform="rotate(45 400 10)"
            fill="hsl(var(--primary))"
            style={{
              opacity: drawn ? 0.9 : 0,
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transition: 'opacity 500ms ease',
            }}
          />
        </svg>
      </div>
    </div>
  );
}
