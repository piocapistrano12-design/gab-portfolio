'use client';
import { useEffect } from 'react';
import { C } from '@/lib/colors';

const TARGETS = '.btn,nav a,.badge,.key,#ctog,.vbtn,.ctrl button,.copy,.pdn button,.repos a';
const COLORS = [C.cyan, C.pink, C.green, C.amber];

/** Click feedback everywhere: a ripple from the click point, a springy press, and a burst of small balls. */
export default function Fx() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onDown = (e: PointerEvent) => {
      const el = (e.target as Element).closest<HTMLElement>(TARGETS);
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!el.classList.contains('key')) {
        const rip = document.createElement('span');
        rip.className = 'rip';
        const d = Math.max(r.width, r.height) * 2.2;
        rip.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        el.style.overflow = el.classList.contains('badge') ? 'visible' : 'hidden';
        el.appendChild(rip); setTimeout(() => rip.remove(), 650);
      }
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
      setTimeout(() => el.classList.remove('pop'), 500);
      /* a little burst of balls from the click point */
      const n = el.classList.contains('badge') || el.id === 'ctog' ? 10 : 6;
      for (let i = 0; i < n; i++) {
        const b = document.createElement('i');
        b.className = 'spark';
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.5, dist = 26 + Math.random() * 30;
        b.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;background:${COLORS[i % COLORS.length]};--x:${Math.cos(a) * dist}px;--y:${Math.sin(a) * dist}px`;
        document.body.appendChild(b); setTimeout(() => b.remove(), 650);
      }
    };
    addEventListener('pointerdown', onDown, { passive: true });
    return () => removeEventListener('pointerdown', onDown);
  }, []);
  return null;
}
