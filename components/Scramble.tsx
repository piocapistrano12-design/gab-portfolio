'use client';
import { useEffect } from 'react';

const GLYPHS = '01<>/{}[]#$%&*+=?ABCDEFGHJKLMNPQRSTUVWXYZ';

/** Letters cycle through code glyphs and settle left to right on the real text. */
function scramble(el: HTMLElement, ms: number) {
  const node = [...el.childNodes].find(n => n.nodeType === 3 && n.textContent!.trim()) as Text | undefined;
  if (!node || el.dataset.scrambling) return;
  const final = el.dataset.text ?? (el.dataset.text = node.textContent!);
  el.dataset.scrambling = '1';
  const box = el.closest<HTMLElement>('a,.btn,p') ?? el, r = box.getBoundingClientRect();
  /* glyphs differ in width: hold the box still. A paragraph keeps its height, a link keeps its width and one line. */
  if (box.tagName === 'P') box.style.height = `${r.height}px`; else { box.style.width = `${r.width}px`; box.style.whiteSpace = 'nowrap'; }
  const t0 = performance.now();
  const tick = (now: number) => {
    const p = Math.min(1, (now - t0) / ms), fixed = Math.floor(p * final.length);
    node.textContent = final.split('').map((ch, i) => (i < fixed || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
    if (p < 1) requestAnimationFrame(tick); else { node.textContent = final; box.style.width = box.style.height = box.style.whiteSpace = ''; delete el.dataset.scrambling; }
  };
  requestAnimationFrame(tick);
}

/** Nav links and hero buttons scramble on hover or focus; the hero line decodes once the intro has placed it. */
export default function Scramble() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const sel = 'nav a, nav a .full, .acts .btn';
    const on = (e: Event) => {
      const a = (e.target as Element).closest?.<HTMLElement>(sel); if (!a) return;
      scramble(a.querySelector<HTMLElement>('.full') ?? a, 380);
    };
    document.addEventListener('pointerover', on);
    document.addEventListener('focusin', on);

    const root = document.documentElement, line = document.querySelector<HTMLElement>('.who p');
    let t = 0, done = false;
    const check = () => {
      clearTimeout(t);
      if (done || root.classList.contains('intro-on') || root.classList.contains('build')) return;
      t = window.setTimeout(() => { if (line && !done) { done = true; scramble(line, 900); } }, 700); // waits out the gap between intro phases
    };
    const mo = new MutationObserver(check); mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    check();
    return () => { document.removeEventListener('pointerover', on); document.removeEventListener('focusin', on); mo.disconnect(); clearTimeout(t); };
  }, []);
  return null;
}
