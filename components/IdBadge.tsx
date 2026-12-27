'use client';
import { useEffect, useRef } from 'react';

const LEN = 420; // strap length from the pin to the clip, in px

/** Gab's photo as a staff ID on a lanyard. Pull it and let go: the strap stretches, snaps back and swings.
 *  Left alone it sways a little. The badge is a weight on a spring, simulated only while it is on screen. */
export default function IdBadge() {
  const hang = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = hang.current!, c = card.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let x = 70, y = -30, vx = 0, vy = 0, tx = 0, ty = 0, held = false, raf = 0, on = false, sx = 0, sy = 0, last = 0;
    const tick = (t: number) => {
      const dt = Math.min(2, last ? (t - last) / 16.7 : 1); last = t;
      if (held) { vx = (tx - x) * 0.3; vy = (ty - y) * 0.3; x += vx * dt; y += vy * dt; }
      else {
        vx += (-x * 0.011 + Math.sin(t / 1300) * 0.05) * dt; vy += -y * 0.075 * dt;
        vx *= 0.985 ** dt; vy *= 0.9 ** dt; x += vx * dt; y += vy * dt;
      }
      const len = Math.hypot(x, LEN + y), a = -Math.atan2(x, LEN + y);
      h.style.transform = `rotate(${a}rad) translateY(${len - LEN}px)`;
      c.style.transform = `rotateY(${Math.max(-32, Math.min(32, vx * 2.4))}deg) rotateX(${Math.max(-20, Math.min(20, -vy * 1.2))}deg)`;
      c.style.setProperty('--gx', `${30 + vx * 5}%`);
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    const down = (e: PointerEvent) => { held = true; sx = e.clientX - x; sy = e.clientY - y; tx = x; ty = y; h.classList.add('held'); };
    const move = (e: PointerEvent) => { if (!held) return; tx = Math.max(-320, Math.min(320, e.clientX - sx)); ty = Math.max(-160, Math.min(170, e.clientY - sy)); };
    const up = () => { held = false; h.classList.remove('held'); };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on && !raf) { last = 0; raf = requestAnimationFrame(tick); } });
    io.observe(h.parentElement!);
    h.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); h.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }, []);
  return (
    <figure className="idb" aria-label="ID badge: Hi, I'm Gab. I build sites and fix PCs.">
      <div className="idb-hang" ref={hang} style={{ transformOrigin: `50% ${-LEN}px` }}>
        <span className="idb-strap" aria-hidden="true"><i>{'GAB · DEV · '.repeat(14)}</i></span>
        <span className="idb-clip" aria-hidden="true" />
        <div className="idb-case" ref={card}>
          <span className="idb-slot" aria-hidden="true" />
          <div className="idb-card">
            <div className="idb-top"><b>GAB.DEV</b><span>STAFF</span></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photo.webp" alt="Gab in a suit" width="576" height="576" loading="lazy" draggable={false} />
            <div className="idb-tag">
              <span className="idb-hello">HELLO</span>
              <strong>Hi, I&apos;m Gab.</strong>
              <em>I build sites and fix PCs.</em>
            </div>
            <div className="idb-foot"><span>ID GPC-0001<br />Web · Design · Computers</span><i aria-hidden="true" /></div>
          </div>
          <span className="idb-glare" aria-hidden="true" />
        </div>
      </div>
    </figure>
  );
}
