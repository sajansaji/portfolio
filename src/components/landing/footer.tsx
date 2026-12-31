'use client';

import { Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useRef, useState } from 'react';

const WORDMARK_TEXT = 'Sajan Saji';
const CHARS = Array.from(WORDMARK_TEXT);

const START_OFFSET_PERCENT = 110; // Completely hidden below bottom edge initially
const RESTING_OFFSET_PERCENT = 22; // Memora-style cropped resting baseline at page end
const FLEX_RADIUS = 135;
const LERP = 0.16;

type LetterState = {
  scaleX: number;
  scaleY: number;
  y: number;
  skewX: number;
  glow: number;
};

const createInitialStates = (): LetterState[] =>
  CHARS.map(() => ({ scaleX: 1, scaleY: 1, y: 0, skewX: 0, glow: 0 }));

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const letterStatesRef = useRef<LetterState[]>(createInitialStates());
  const pointerRef = useRef<{ x: number; active: boolean }>({ x: 0, active: false });
  const flexRafRef = useRef<number>(0);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  // Scroll-linked rise: hidden completely below bottom edge -> rises to cropped resting position at end of page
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

      // Progress runs 0 when footer top enters viewport bottom -> 1 when scrolled to very end
      const raw = (vh - rect.top) / footerHeight;
      const progress = Math.min(1, Math.max(0, raw));
      const eased = 1 - Math.pow(1 - progress, 3);

      const y = START_OFFSET_PERCENT + (RESTING_OFFSET_PERCENT - START_OFFSET_PERCENT) * eased;
      const opacity = eased <= 0.02 ? 0 : Math.min(1, eased * 1.15);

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

  // Per-letter interactive proximity flexing/distortion on hover (inspired by labs.chaingpt.org)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !finePointer) return;

    const states = letterStatesRef.current;

    const step = () => {
      flexRafRef.current = 0;
      let moving = false;
      const { x: px, active } = pointerRef.current;

      for (let i = 0; i < CHARS.length; i++) {
        const el = letterRefs.current[i];
        if (!el || CHARS[i] === ' ') continue;

        let targetScaleX = 1;
        let targetScaleY = 1;
        let targetY = 0;
        let targetSkewX = 0;
        let targetGlow = 0;

        if (active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const dx = cx - px;
          const influence = Math.exp(-(dx * dx) / (2 * FLEX_RADIUS * FLEX_RADIUS));

          targetScaleY = 1 + influence * 0.26;
          targetScaleX = 1 - influence * 0.08;
          targetY = -influence * 18;
          targetSkewX = Math.max(-10, Math.min(10, dx / 22)) * influence;
          targetGlow = influence;
        }

        const s = states[i];
        s.scaleX += (targetScaleX - s.scaleX) * LERP;
        s.scaleY += (targetScaleY - s.scaleY) * LERP;
        s.y += (targetY - s.y) * LERP;
        s.skewX += (targetSkewX - s.skewX) * LERP;
        s.glow += (targetGlow - s.glow) * LERP;

        el.style.transform = `translate3d(0, ${s.y.toFixed(2)}px, 0) scale(${s.scaleX.toFixed(3)}, ${s.scaleY.toFixed(3)}) skewX(${s.skewX.toFixed(2)}deg)`;
        el.style.filter =
          s.glow > 0.01
            ? `brightness(${(1 + s.glow * 0.95).toFixed(3)}) drop-shadow(0 0 ${(s.glow * 18).toFixed(1)}px hsla(45, 68%, 52%, ${(s.glow * 0.35).toFixed(3)}))`
            : 'none';

        if (
          Math.abs(targetScaleY - s.scaleY) > 0.002 ||
          Math.abs(targetY - s.y) > 0.08 ||
          Math.abs(targetSkewX - s.skewX) > 0.05 ||
          Math.abs(targetGlow - s.glow) > 0.005
        ) {
          moving = true;
        }
      }

      if (moving) {
        flexRafRef.current = window.requestAnimationFrame(step);
      }
    };

    const schedule = () => {
      if (!flexRafRef.current) {
        flexRafRef.current = window.requestAnimationFrame(step);
      }
    };

    const wrap = wordmarkWrapRef.current;
    if (!wrap) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = e.clientX;
      pointerRef.current.active = true;
      schedule();
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      schedule();
    };

    wrap.addEventListener('pointermove', onPointerMove, { passive: true });
    wrap.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      if (flexRafRef.current) {
        window.cancelAnimationFrame(flexRafRef.current);
      }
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

      {/* Memora-style cropped rising wordmark with interactive per-letter hover flex */}
      <div
        ref={wordmarkWrapRef}
        aria-hidden="true"
        className="relative w-full select-none overflow-hidden pt-10 md:pt-14"
      >
        <div
          ref={wordmarkRef}
          className="cursor-default whitespace-nowrap text-center font-headline text-[clamp(3.2rem,15.5vw,13.5rem)] font-bold leading-[0.84] tracking-[-0.03em] will-change-[transform,opacity] motion-reduce:!translate-y-[22%] motion-reduce:!opacity-100"
          style={{
            transform: `translate3d(0, ${START_OFFSET_PERCENT}%, 0)`,
            opacity: 0,
          }}
        >
          {CHARS.map((char, idx) =>
            char === ' ' ? (
              <span key={`space-${idx}`} className="inline-block w-[0.26em]">
                {'\u00A0'}
              </span>
            ) : (
              <span
                key={`${char}-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                style={{ transformOrigin: 'center bottom' }}
                className="inline-block bg-gradient-to-b from-primary/35 via-primary/18 to-primary/[0.03] bg-clip-text text-transparent will-change-[transform,filter] dark:from-primary/30 dark:via-primary/12 dark:to-transparent motion-reduce:!transform-none motion-reduce:!filter-none"
              >
                {char}
              </span>
            )
          )}
        </div>
      </div>
    </footer>
  );
}
