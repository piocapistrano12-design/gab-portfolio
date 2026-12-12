'use client';
import { useEffect, useRef } from 'react';

/** Page background behind the light sections: blueprint grid, circuit traces with travelling signals,
 *  two slow navy and cyan glows, and a soft spotlight that follows the pointer. */
export default function Backdrop() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const d = el.current; if (!d) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
    let raf = 0, x = 50, y = 30;
    const move = (e: PointerEvent) => {
      x = (e.clientX / innerWidth) * 100; y = (e.clientY / innerHeight) * 100;
      if (!raf) raf = requestAnimationFrame(() => { d.style.setProperty('--mx', x + '%'); d.style.setProperty('--my', y + '%'); raf = 0; });
    };
    addEventListener('pointermove', move, { passive: true });
    return () => { removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  const traces = [
    'M-20 140 H220 L260 180 H520', 'M1460 90 H1180 L1140 130 H900', 'M-20 620 H140 L190 570 H380 L420 610 H600',
    'M1460 700 H1260 L1210 650 H1000', 'M300 980 V860 L340 820 H560', 'M1180 980 V900 L1140 860 H960',
  ];
  return (
    <div className="bgfx" ref={el} aria-hidden="true">
      <i className="orb o1" /><i className="orb o2" />
      <div className="grid" />
      <svg viewBox="0 0 1440 960" preserveAspectRatio="xMidYMid slice">
        {traces.map((d, i) => (
          <g key={d}>
            <path className="tr" d={d} />
            <path className="sig" d={d} style={{ animationDelay: `${i * -2.3}s` }} />
          </g>
        ))}
        {[[520, 180], [900, 130], [600, 610], [1000, 650], [560, 820], [960, 860], [220, 140], [380, 570]].map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}><circle className="pad" cx={cx} cy={cy} r="5" /><circle className="padc" cx={cx} cy={cy} r="2" /></g>
        ))}
      </svg>
      <div className="spot" />
    </div>
  );
}
