'use client';

import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

const GLYPHS = '01ABCDEF#_';

type ScrambleTextProps = {
  text: string;
  className?: string;
  /** Automatically run a quick scramble once when the text prop changes */
  scrambleOnChange?: boolean;
};

/**
 * Lightweight hover/change monospace character scramble inspired by
 * ChainGPT Labs' scramble-link micro-interaction.
 */
export default function ScrambleText({
  text,
  className,
  scrambleOnChange = false,
}: ScrambleTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);
  const isFirstRef = useRef(true);

  const runScramble = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(text);
      return;
    }

    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }

    let iteration = 0;
    const target = text;

    timerRef.current = window.setInterval(() => {
      iteration += 0.55;
      const next = target
        .split('')
        .map((char, idx) => {
          if (char === ' ' || char === '/' || char === '·' || char === '—') {
            return char;
          }
          if (idx < iteration) {
            return target[idx];
          }
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setDisplay(next);

      if (iteration >= target.length) {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setDisplay(target);
      }
    }, 28);
  };

  useEffect(() => {
    if (isFirstRef.current) {
      isFirstRef.current = false;
      setDisplay(text);
      return;
    }
    if (scrambleOnChange) {
      runScramble();
    } else {
      setDisplay(text);
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, scrambleOnChange]);

  return (
    <span
      onPointerEnter={runScramble}
      className={cn(className)}
    >
      {display}
    </span>
  );
}
