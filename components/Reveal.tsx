'use client';
import { useEffect } from 'react';

/** Fades sections in as they scroll into view (only when motion is allowed). */
export default function Reveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('.rv')];
    if (!document.documentElement.classList.contains('js')) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return;
      const t = en.target as HTMLElement;
      t.querySelectorAll<HTMLElement>('.key').forEach((k, i) => { const d = (0.25 + i * 0.05).toFixed(2); k.style.transitionDelay = `0s,0s,${d}s,${d}s`; });
      t.classList.add('in');
      io.unobserve(t);
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
  return null;
}
