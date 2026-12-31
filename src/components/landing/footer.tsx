'use client';

import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';

const RESTING_OFFSET_PERCENT = 22;
const START_OFFSET_PERCENT = 78;

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    const wordmark = wordmarkRef.current;
    if (!footer || !wordmark) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      wordmark.style.transform = `translate3d(0, ${RESTING_OFFSET_PERCENT}%, 0)`;
      wordmark.style.opacity = '1';
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const rect = footer.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const footerHeight = Math.max(rect.height, 1);

      // Progress runs 0 when footer top enters viewport bottom -> 1 when scrolled to the bottom
      const raw = (vh - rect.top) / footerHeight;
      const progress = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - progress, 3);

      const y = START_OFFSET_PERCENT + (RESTING_OFFSET_PERCENT - START_OFFSET_PERCENT) * eased;
      const opacity = 0.25 + 0.75 * eased;

      wordmark.style.transform = `translate3d(0, ${y.toFixed(2)}%, 0)`;
      wordmark.style.opacity = opacity.toFixed(3);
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
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative mt-16 overflow-hidden border-t border-border/50 bg-accent/[0.04] pt-10 dark:bg-card/60"
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-between gap-4 border-b border-border/40 pb-8 md:flex-row md:pb-10">
          <p className="text-sm text-foreground/60">
            &copy; {year} Sajan Saji. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://github.com/sajansaji"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <Github />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a
                href="https://linkedin.com/in/sajansaji"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <Linkedin />
              </a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="mailto:sajansaji2002@gmail.com" aria-label="Email">
                <Mail />
              </a>
            </Button>
          </div>
        </div>
      </div>

      {/* Memora-style cropped rising watermark wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative w-full select-none overflow-hidden pt-4 md:pt-8"
      >
        <div
          ref={wordmarkRef}
          className="whitespace-nowrap bg-gradient-to-b from-primary/35 via-primary/18 to-primary/[0.03] bg-clip-text text-center font-headline text-[clamp(3.2rem,15.5vw,13.5rem)] font-bold leading-[0.82] tracking-[-0.03em] text-transparent will-change-[transform,opacity] dark:from-primary/25 dark:via-primary/10 dark:to-transparent motion-reduce:!transform-none motion-reduce:!opacity-100"
          style={{
            transform: `translate3d(0, ${RESTING_OFFSET_PERCENT}%, 0)`,
            opacity: 1,
          }}
        >
          Sajan Saji
        </div>
      </div>
    </footer>
  );
}
