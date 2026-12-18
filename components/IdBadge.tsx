'use client';
import { useRef } from 'react';

/** Gab's photo as a staff ID in a clear plastic holder on a lanyard, with a "Hi, I'm Gab" name tag.
 *  It sways on its own, tilts toward the pointer and swings when clicked. */
export default function IdBadge() {
  const card = useRef<HTMLDivElement>(null);
  const tilt = (e: React.PointerEvent) => {
    const el = card.current; if (!el || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 14).toFixed(1)}deg`); el.style.setProperty('--ry', `${(x * 18).toFixed(1)}deg`);
    el.style.setProperty('--gx', `${((x + 0.5) * 100).toFixed(0)}%`);
  };
  const reset = () => { const el = card.current; if (!el) return; el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); el.style.setProperty('--gx', '30%'); };
  const swing = () => { const el = card.current?.parentElement; if (!el) return; el.classList.remove('swing'); void el.offsetWidth; el.classList.add('swing'); };
  return (
    <figure className="idb" aria-label="ID badge: Hi, I'm Gab. I'm a developer.">
      <div className="idb-hang" onClick={swing}>
        <span className="idb-strap" aria-hidden="true"><i>GAB · DEV · GAB · DEV · GAB · DEV · GAB · DEV</i></span>
        <span className="idb-clip" aria-hidden="true" />
        <div className="idb-case" ref={card} onPointerMove={tilt} onPointerLeave={reset}>
          <span className="idb-slot" aria-hidden="true" />
          <div className="idb-card">
            <div className="idb-top"><b>GAB.DEV</b><span>STAFF</span></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="photo.webp" alt="Gab in a suit" width="576" height="576" loading="lazy" />
            <div className="idb-tag">
              <span className="idb-hello">HELLO</span>
              <strong>Hi, I&apos;m Gab.</strong>
              <em>I&apos;m a developer.</em>
            </div>
            <div className="idb-foot"><span>ID GPC-0001<br />Web · Design · CSS NC II</span><i aria-hidden="true" /></div>
          </div>
          <span className="idb-glare" aria-hidden="true" />
        </div>
      </div>
    </figure>
  );
}
