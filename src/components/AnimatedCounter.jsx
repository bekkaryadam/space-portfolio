import React, { useEffect, useState } from 'react';
import { useInView } from './Reveal';

export default function AnimatedCounter({ value, duration = 1400 }) {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;

    const match = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      setDisplay(value);
      return;
    }

    const target = parseFloat(match[1]);
    const suffix = match[2] || '';
    const decimals = match[1].includes('.') ? match[1].split('.')[1].length : 0;

    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplay(`${current.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, duration]);

  return <span ref={ref}>{display}</span>;
}
