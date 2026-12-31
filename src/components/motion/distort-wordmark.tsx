'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from 'next-themes';

type Impulse = {
  x: number; // CSS px relative to canvas
  y: number;
  vx: number;
  vy: number;
  strength: number;
  time: number; // ms timestamp
};

type DistortWordmarkProps = {
  text: string;
};

const IDLE_HOLD_MS = 450; // Stay flexed briefly after cursor stops, then smoothly recover
const DECAY_RATE = 0.88; // Exponential relaxation per 60fps tick
const RADIUS = 130; // Distortion influence radius (CSS px)
const STRIP_H = 5; // Horizontal strip height for stepped labs-style fluid warp
const MAX_IMPULSES = 18;
const RESTING_OFFSET_PERCENT = 22; // Memora-style cropped bottom baseline

export default function DistortWordmark({ text }: DistortWordmarkProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const offscreenRef = useRef<HTMLCanvasElement | null>(null);
  const impulsesRef = useRef<Impulse[]>([]);
  const lastPointerRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const lastMoveTimeRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const sizeRef = useRef<{ w: number; h: number; dpr: number }>({ w: 0, h: 0, dpr: 1 });
  const fontRef = useRef<string>('700 180px "Playfair Display", Georgia, serif');

  useEffect(() => {
    setMounted(true);
  }, []);

  // Trigger a visible bottom-to-top rise when the footer actually enters view
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
          } else if (entry.boundingClientRect.top > window.innerHeight) {
            // Reset only when scrolled completely back above the footer so it replays next visit
            setRevealed(false);
          }
        }
      },
      {
        threshold: 0.15,
      }
    );

    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  // Main Canvas 2D renderer + interactive quantized distortion loop
  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDark = resolvedTheme !== 'light';

    if (!offscreenRef.current) {
      offscreenRef.current = document.createElement('canvas');
    }
    const offscreen = offscreenRef.current;
    const octx = offscreen.getContext('2d');
    if (!octx) return;

    const measureAndPaintSource = () => {
      const w = wrap.clientWidth;
      if (w <= 0) return;

      // Compute fluid font size matching clamp(3.2rem, 15.5vw, 13.5rem)
      const vwFont = Math.min(216, Math.max(51.2, w * 0.152));
      const h = Math.round(vwFont * 1.12);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      sizeRef.current = { w, h, dpr };

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      offscreen.width = canvas.width;
      offscreen.height = canvas.height;

      // Read exact computed font-family for Playfair Display loaded by Google Fonts
      const computedFamily =
        window.getComputedStyle(wrap).fontFamily || '"Playfair Display", Georgia, serif';
      fontRef.current = `700 ${vwFont}px ${computedFamily}`;

      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.clearRect(0, 0, w, h);

      // Rich visible gold gradient tuned separately for Dark and Light modes
      const grad = octx.createLinearGradient(0, h * 0.08, 0, h * 0.96);
      if (isDark) {
        grad.addColorStop(0, 'rgba(224, 182, 58, 0.36)');
        grad.addColorStop(0.55, 'rgba(216, 173, 49, 0.16)');
        grad.addColorStop(1, 'rgba(216, 173, 49, 0.02)');
      } else {
        // Stronger burnished amber/gold so light mode matches dark mode presence clearly
        grad.addColorStop(0, 'rgba(166, 120, 14, 0.56)');
        grad.addColorStop(0.55, 'rgba(198, 149, 28, 0.36)');
        grad.addColorStop(1, 'rgba(216, 173, 49, 0.10)');
      }

      octx.font = fontRef.current;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = grad;

      // Apply subtle tight letter-spacing on browsers supporting canvas letterSpacing
      if ('letterSpacing' in octx) {
        (octx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${(-vwFont * 0.03).toFixed(2)}px`;
      }

      octx.fillText(text, w / 2, h * 0.54);
    };

    const drawFrame = (now: number) => {
      rafRef.current = 0;
      const { w, h, dpr } = sizeRef.current;
      if (w <= 0 || h <= 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const impulses = impulsesRef.current;
      const idleElapsed = now - lastMoveTimeRef.current;
      const isRecovering = idleElapsed > IDLE_HOLD_MS;

      // Decay active impulses: gentle while moving, smooth recovery after idle hold
      let maxStrength = 0;
      for (let i = impulses.length - 1; i >= 0; i--) {
        const imp = impulses[i];
        imp.strength *= isRecovering ? DECAY_RATE : 0.965;
        if (imp.strength < 0.025) {
          impulses.splice(i, 1);
        } else if (imp.strength > maxStrength) {
          maxStrength = imp.strength;
        }
      }

      if (impulses.length === 0 || reduced) {
        // Crystal-sharp resting text with zero distortion
        ctx.drawImage(offscreen, 0, 0, w, h);
        return;
      }

      // Localized quantized distortion: draw clean base, then warp only blocks near active impulses
      const stripH = STRIP_H;
      const blockW = 24;

      // Fast path: draw clean undistorted source first
      ctx.drawImage(offscreen, 0, 0, w, h);

      // Two-pass localized distortion: clear affected resting cells first, then paint warped slices on top
      const displaced: Array<{
        x: number;
        y: number;
        sw: number;
        sh: number;
        dx: number;
        dy: number;
        energy: number;
      }> = [];

      for (let y = 0; y < h; y += stripH) {
        const sh = Math.min(stripH, h - y);
        const bandCenterY = y + sh / 2;

        let bandActive = false;
        for (let i = 0; i < impulses.length; i++) {
          const dyCheck = bandCenterY - impulses[i].y;
          if (dyCheck * dyCheck <= RADIUS * RADIUS) {
            bandActive = true;
            break;
          }
        }
        if (!bandActive) continue;

        for (let x = 0; x < w; x += blockW) {
          const sw = Math.min(blockW, w - x);
          const cellCenterX = x + sw / 2;

          let dx = 0;
          let dy = 0;
          let energy = 0;

          for (let i = 0; i < impulses.length; i++) {
            const imp = impulses[i];
            const distX = cellCenterX - imp.x;
            const distY = bandCenterY - imp.y;
            const distSq = distX * distX + distY * distY;
            if (distSq > RADIUS * RADIUS) continue;

            const weight = Math.exp(-distSq / (2 * (RADIUS * 0.48) * (RADIUS * 0.48)));
            const stepRipple =
              Math.round(Math.sin(y * 0.16 + x * 0.05 + now * 0.008 + i * 0.9) * 3) / 3;
            dx += (imp.vx * 0.65 + stepRipple * 16) * weight * imp.strength;
            dy += (imp.vy * 0.25 + stepRipple * 6) * weight * imp.strength;
            energy = Math.max(energy, weight * imp.strength);
          }

          if (energy < 0.04) continue;

          dx = Math.max(-42, Math.min(42, dx));
          dy = Math.max(-14, Math.min(14, dy));

          ctx.clearRect(x, y, sw, sh);
          displaced.push({ x, y, sw, sh, dx, dy, energy });
        }
      }

      for (let i = 0; i < displaced.length; i++) {
        const d = displaced[i];
        if (d.energy > 0.22) {
          ctx.save();
          ctx.globalAlpha = Math.min(0.45, d.energy * 0.38);
          ctx.drawImage(
            offscreen,
            d.x * dpr,
            d.y * dpr,
            d.sw * dpr,
            d.sh * dpr,
            d.x + d.dx * 1.35,
            d.y + d.dy * 1.2,
            d.sw,
            d.sh
          );
          ctx.restore();
        }

        ctx.drawImage(
          offscreen,
          d.x * dpr,
          d.y * dpr,
          d.sw * dpr,
          d.sh * dpr,
          d.x + d.dx,
          d.y + d.dy,
          d.sw,
          d.sh
        );
      }

      // Keep animating until every impulse decays cleanly back to rest
      if (impulses.length > 0 && maxStrength >= 0.025) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      }
    };

    const ensureAnimating = () => {
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(drawFrame);
      }
    };

    const renderInitial = () => {
      measureAndPaintSource();
      drawFrame(performance.now());
    };

    renderInitial();
    if ('fonts' in document) {
      document.fonts.ready.then(renderInitial);
    }

    const onResize = () => {
      renderInitial();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reduced || e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const now = performance.now();

      const last = lastPointerRef.current;
      let vx = 0;
      let vy = 0;
      if (last) {
        const dt = Math.max(12, now - last.time);
        vx = ((x - last.x) / dt) * 18;
        vy = ((y - last.y) / dt) * 18;
      } else {
        vx = 18;
      }

      // Clamp velocity
      vx = Math.max(-55, Math.min(55, vx));
      vy = Math.max(-35, Math.min(35, vy));

      lastPointerRef.current = { x, y, time: now };
      lastMoveTimeRef.current = now;

      const speed = Math.hypot(vx, vy);
      const strength = Math.min(1.4, Math.max(0.55, speed / 22));

      const impulses = impulsesRef.current;
      impulses.push({ x, y, vx, vy, strength, time: now });
      if (impulses.length > MAX_IMPULSES) {
        impulses.shift();
      }

      ensureAnimating();
    };

    const onPointerLeave = () => {
      lastPointerRef.current = null;
      // Trigger smooth immediate recovery when cursor exits
      lastMoveTimeRef.current = performance.now() - IDLE_HOLD_MS;
      ensureAnimating();
    };

    window.addEventListener('resize', onResize, { passive: true });
    wrap.addEventListener('pointermove', onPointerMove, { passive: true });
    wrap.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener('resize', onResize);
      wrap.removeEventListener('pointermove', onPointerMove);
      wrap.removeEventListener('pointerleave', onPointerLeave);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [mounted, resolvedTheme, text]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full select-none overflow-hidden pt-4 font-headline md:pt-8"
    >
      <span className="sr-only">{text}</span>
      <div
        aria-hidden="true"
        className="flex w-full justify-center will-change-[transform,opacity] motion-reduce:!transform-none motion-reduce:!opacity-100"
        style={{
          transform: revealed
            ? `translate3d(0, ${RESTING_OFFSET_PERCENT}%, 0)`
            : 'translate3d(0, 108%, 0)',
          opacity: revealed ? 1 : 0,
          transition:
            'transform 950ms cubic-bezier(0.16, 1, 0.3, 1), opacity 650ms ease-out',
        }}
      >
        <canvas
          ref={canvasRef}
          className="block max-w-full cursor-default"
        />
      </div>
    </div>
  );
}
