'use client';
import { useEffect } from 'react';

/** Pictures marked .dm appear through a sweeping dot-matrix screen the first time they scroll into view (and again when swapped). */
export default function DotReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    root.classList.add('dm-on');
    const done = (img: HTMLElement) => { img.classList.remove('dm-in'); img.classList.add('dm-done'); };
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, k) => {
      const img = e.target as HTMLElement; io.unobserve(img);
      img.addEventListener('animationend', () => done(img), { once: true });
      img.style.setProperty('--dmd', `${Math.min(k, 4) * 0.12}s`);
      img.classList.add('dm-in');
      window.setTimeout(() => done(img), 3200); // safety: never leave a picture masked
    }), { rootMargin: '0px 0px -12% 0px' });
    const seen = new WeakSet<Element>();
    const scan = () => document.querySelectorAll('img.dm:not(.dm-done):not(.dm-in)').forEach(img => { if (!seen.has(img)) { seen.add(img); io.observe(img); } });
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); root.classList.remove('dm-on'); };
  }, []);
  return null;
}
