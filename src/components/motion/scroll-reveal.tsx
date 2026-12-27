'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

type RevealVariant = 'up' | 'scale' | 'fade';

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  duration?: number;
};

const hiddenClasses: Record<RevealVariant, string> = {
  up: 'opacity-0 translate-y-7',
  scale: 'opacity-0 translate-y-5 scale-[0.97]',
  fade: 'opacity-0',
};

export default function ScrollReveal({
  children,
  className,
  variant = 'up',
  delay = 0,
  duration = 700,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={cn(
        'transition-[opacity,transform] will-change-[opacity,transform] motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:transform-none',
        isVisible ? 'opacity-100 translate-y-0 scale-100' : hiddenClasses[variant],
        className
      )}
    >
      {children}
    </div>
  );
}
