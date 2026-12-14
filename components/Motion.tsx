'use client';
import { useEffect } from 'react';

/** Two moves from the Motion Sites playbook:
 *  1. Hero depth: as the hero scrolls away, the PORTFOLIO headline, photo and tiles drift at different speeds while the text holds still.
 *  2. Headings arrive word by word, each word rising out of a blur (60 ms stagger). */
export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;

    const hero = document.querySelector<HTMLElement>('.hero');
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!hero) return;
        const y = Math.min(scrollY, hero.offsetHeight);
        hero.style.setProperty('--sy', String(y));
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const heads = [...document.querySelectorAll<HTMLElement>('main h2, .brief .big')];
    heads.forEach(h => {
      let i = 0;
      const walk = (n: Node) => [...n.childNodes].forEach(c => {
        if (c.nodeType !== 3) return walk(c);
        const frag = document.createDocumentFragment();
        c.textContent!.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.append(part); return; }
          const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', String(i++)); s.textContent = part; frag.append(s);
        });
        c.replaceWith(frag);
      });
      walk(h);
      h.classList.add('wsplit');
    });
    root.classList.add('motion-on');
    // toggles both ways so headings replay when scrolled back into view
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('win', e.isIntersecting)));
    heads.forEach(h => io.observe(h));
    return () => { removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); io.disconnect(); root.classList.remove('motion-on'); };
  }, []);
  return null;
}
