'use client';
import { useEffect, useRef } from 'react';
import { clamp, glide } from '@/lib/scroll';

/** A paragraph whose words light up one after another as it moves up the screen. */
export default function LitText({ text, className = '' }: { text: string; className?: string }) {
  const el = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const p = el.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ws = [...p.children] as HTMLElement[];
    return glide(p, () => { const r = p.getBoundingClientRect(); return clamp((innerHeight * 0.88 - r.top) / (innerHeight * 0.3 + r.height)); },
      v => ws.forEach((w, i) => { w.style.opacity = String(0.55 + 0.45 * clamp(v * (ws.length + 4) - i, 0, 4) / 4); }));
  }, []);
  return <p ref={el} className={className}>{text.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>;
}
