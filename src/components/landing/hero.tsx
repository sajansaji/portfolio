'use client';

import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import Quote from '@/components/landing/quote';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const orbOneRef = useRef<HTMLDivElement>(null);
  const orbTwoRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);
  const subtitleWrapRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const section = sectionRef.current;
      if (!section) return;
      const y = window.scrollY;
      const height = section.offsetHeight || 700;
      const progress = Math.min(1, Math.max(0, y / height));

      if (orbOneRef.current) {
        orbOneRef.current.style.transform = `translate3d(${(y * -0.06).toFixed(1)}px, ${(y * 0.3).toFixed(1)}px, 0)`;
      }
      if (orbTwoRef.current) {
        orbTwoRef.current.style.transform = `translate3d(${(y * 0.05).toFixed(1)}px, ${(y * -0.18).toFixed(1)}px, 0)`;
      }
      if (titleWrapRef.current) {
        titleWrapRef.current.style.transform = `translate3d(0, ${(y * 0.12).toFixed(1)}px, 0)`;
        titleWrapRef.current.style.opacity = `${Math.max(0, 1 - progress * 1.25).toFixed(3)}`;
      }
      if (subtitleWrapRef.current) {
        subtitleWrapRef.current.style.transform = `translate3d(0, ${(y * 0.18).toFixed(1)}px, 0)`;
        subtitleWrapRef.current.style.opacity = `${Math.max(0, 1 - progress * 1.35).toFixed(3)}`;
      }
      if (cueRef.current) {
        cueRef.current.style.opacity = `${Math.max(0, 1 - y / 90).toFixed(3)}`;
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
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex h-[calc(100vh-4rem)] min-h-[540px] flex-col items-center justify-center overflow-hidden px-4 text-center"
    >
      {/* Subtle ambient parallax depth glows */}
      <div
        ref={orbOneRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-[65%] rounded-full bg-primary/10 blur-[100px] will-change-transform dark:bg-primary/15"
      />
      <div
        ref={orbTwoRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[340px] w-[340px] translate-x-[10%] rounded-full bg-amber-400/10 blur-[90px] will-change-transform dark:bg-primary/10"
      />

      <div className="container relative z-10 mx-auto flex flex-col items-center">
        <div
          ref={titleWrapRef}
          className="will-change-[transform,opacity]"
        >
          <h1 className="animate-hero-enter font-headline text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-primary">
            Embedded Software Engineer
          </h1>
        </div>

        <div
          ref={subtitleWrapRef}
          className="flex flex-col items-center will-change-[transform,opacity]"
        >
          <p
            className="animate-hero-enter font-headline mt-4 max-w-3xl text-lg md:text-xl text-foreground/80"
            style={{ animationDelay: '120ms' }}
          >
            I design and develop software for embedded systems and devices
          </p>
          <div className="animate-hero-enter" style={{ animationDelay: '240ms' }}>
            <Quote />
          </div>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        ref={cueRef}
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-foreground/45 transition-colors hover:text-primary will-change-[opacity]"
      >
        <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
        <ChevronDown className="h-4 w-4 animate-float-cue" />
      </a>
    </section>
  );
}
