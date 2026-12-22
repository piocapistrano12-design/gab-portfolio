'use client';
import { useRef } from 'react';

/** A real certificate as a sheet of paper that lifts and turns toward the pointer; opens the PDF. */
export default function Sheet({ title, kind, by, date, file, w, h }: { title: string; kind: string; by: string; date: string; file: string; w: number; h: number }) {
  const el = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    const s = el.current; if (!s || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    s.style.transform = `rotateX(${(0.5 - y) * 14}deg) rotateY(${(x - 0.5) * 18}deg) translateZ(30px)`;
    s.style.setProperty('--gx', `${x * 100}%`); s.style.setProperty('--gy', `${y * 100}%`);
  };
  return (
    <article className="sheet rv">
      <a href={`${file}.pdf`} target="_blank" rel="noreferrer" aria-label={`View certificate (PDF): ${title}`} onPointerMove={move} onPointerLeave={() => { if (el.current) el.current.style.transform = ''; }}>
        <div ref={el}><img src={`${file}.webp`} alt={`Certificate of participation: ${title}`} width={w} height={h} loading="lazy" /></div>
      </a>
      <h3>{title}</h3>
      <p className="meta">{kind}</p>
      <dl><div><dt>Issued by</dt><dd>{by}</dd></div><div><dt>Date</dt><dd>{date}</dd></div></dl>
    </article>
  );
}
