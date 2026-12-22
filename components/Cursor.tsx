import { forwardRef } from 'react';

/** A labelled arrow cursor, as used by the intro, the roaming cursors and the demo hints. */
const Cursor = forwardRef<HTMLDivElement, { name: string; color: string; className?: string; style?: React.CSSProperties }>(
  function Cursor({ name, color, className = '', style }, ref) {
    return (
      <div ref={ref} className={`cu ${className}`} aria-hidden="true" style={{ ['--c' as string]: color, ...style }}>
        <svg viewBox="0 0 24 24"><path d="M3 2l7 19 2.5-8.5L21 10z" fill={color} stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" /></svg>
        <span style={{ background: color }}>{name}</span>
      </div>
    );
  });
export default Cursor;

/** Time of the visitor's last input, shared by the demo cursors so they never fight a real person. */
export const lastInput = { t: 0 };
if (typeof window !== 'undefined') {
  lastInput.t = Date.now();
  ['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(ev => window.addEventListener(ev, () => { lastInput.t = Date.now(); }, { passive: true }));
}
export const motionOK = () => typeof window !== 'undefined' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
/** The "Cursors" switch (Intro.tsx) also stops the demo cursors. */
export const cursorsOff = () => document.documentElement.classList.contains('nocur');
export const inView = (el: Element) => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 0.75 && r.bottom > innerHeight * 0.25; };
/** Moves a cursor (absolutely positioned inside `box`) to a point on `el`. */
export const placeOn = (cur: HTMLElement, el: Element, box: Element, fx: number, fy: number, dur = 0.9) => {
  const r = el.getBoundingClientRect(), b = box.getBoundingClientRect();
  cur.style.setProperty('--t', `${dur}s`);
  cur.style.transform = `translate(${r.left - b.left + r.width * fx}px,${r.top - b.top + r.height * fy}px)`;
};
export const ping = (c: HTMLElement) => { c.classList.remove('click'); void c.offsetWidth; c.classList.add('click'); };
