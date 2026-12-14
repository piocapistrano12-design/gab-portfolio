'use client';
import { useEffect } from 'react';

/** Reveals sections as they scroll into view, both ways: leaving the screen resets them so they play again (only when motion is allowed). */
export default function Reveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('.rv')];
    if (!document.documentElement.classList.contains('js')) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => {
      const t = en.target as HTMLElement;
      if (!en.isIntersecting) { t.classList.remove('in'); return; }
      t.querySelectorAll<HTMLElement>('.key').forEach((k, i) => { const d = (0.25 + i * 0.05).toFixed(2); k.style.transitionDelay = `0s,0s,${d}s,${d}s`; });
      t.classList.add('in');
    }));
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
