'use client';

import { useEffect, useRef } from 'react';

const GLOW_SIZE = 560;
const LERP = 0.14;

/**
 * Ambient radial gold spotlight that smoothly trails the mouse cursor
 * across the viewport on fine-pointer (desktop) devices.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    let rafId = 0;
    let active = false;
    let targetX = -GLOW_SIZE;
    let targetY = -GLOW_SIZE;
    let currentX = -GLOW_SIZE;
    let currentY = -GLOW_SIZE;

    const render = () => {
      rafId = 0;
      currentX += (targetX - currentX) * LERP;
      currentY += (targetY - currentY) * LERP;

      el.style.transform = `translate3d(${(currentX - GLOW_SIZE / 2).toFixed(1)}px, ${(currentY - GLOW_SIZE / 2).toFixed(1)}px, 0)`;

      const dx = Math.abs(targetX - currentX);
      const dy = Math.abs(targetY - currentY);
      if (dx > 0.3 || dy > 0.3) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(render);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!active) {
        active = true;
        currentX = targetX;
        currentY = targetY;
        el.style.opacity = '1';
      }
      schedule();
    };

    const onPointerLeave = () => {
      active = false;
      el.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('blur', onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="cursor-glow pointer-events-none fixed left-0 top-0 z-[5] rounded-full opacity-0 transition-opacity duration-500 will-change-[transform,opacity]"
      style={{
        width: GLOW_SIZE,
        height: GLOW_SIZE,
        transform: `translate3d(-${GLOW_SIZE}px, -${GLOW_SIZE}px, 0)`,
      }}
    />
  );
}
