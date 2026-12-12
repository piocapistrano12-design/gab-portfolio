'use client';
import { useEffect } from 'react';

/** Turns the PORTFOLIO masthead into particles: they sit in the letter shapes and scatter away
 *  from the pointer, then drift back. The DOM text stays for layout and the intro; it just goes transparent. */
export default function ParticleMast() {
  useEffect(() => {
    const mast = document.querySelector<HTMLElement>('.mast');
    const hero = document.querySelector<HTMLElement>('.hero');
    if (!mast || !hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const cv = document.createElement('canvas');
    cv.className = 'mast-cv'; cv.setAttribute('aria-hidden', 'true');
    mast.appendChild(cv);
    const ctx = cv.getContext('2d')!;
    let W = 0, H = 0, dpr = 1, px: Float32Array, py: Float32Array, hx: Float32Array, hy: Float32Array, vx: Float32Array, vy: Float32Array, n = 0;
    let gap = 4, mx = -9999, my = -9999, raf = 0, running = false, visible = true, dead = false;
    const R = () => Math.max(70, W * 0.07);

    const build = () => {
      const cs = getComputedStyle(mast); const box = mast.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2); W = box.width; H = box.height;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const off = document.createElement('canvas'); off.width = Math.ceil(W); off.height = Math.ceil(H);
      const o = off.getContext('2d')!;
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      (o as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = cs.letterSpacing;
      o.textBaseline = 'alphabetic'; o.fillStyle = '#fff';
      const m = o.measureText('PORTFOLIO');
      const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
      o.fillText('PORTFOLIO', (W - m.width) / 2, (H + asc - desc) / 2);
      const data = o.getImageData(0, 0, off.width, off.height).data;
      gap = Math.max(3, Math.round(parseFloat(cs.fontSize) / 46));
      const xs: number[] = [], ys: number[] = [];
      for (let y = 0; y < off.height; y += gap) for (let x = 0; x < off.width; x += gap) if (data[(y * off.width + x) * 4 + 3] > 120) { xs.push(x); ys.push(y); }
      n = xs.length; hx = Float32Array.from(xs); hy = Float32Array.from(ys);
      px = Float32Array.from(xs); py = Float32Array.from(ys); vx = new Float32Array(n); vy = new Float32Array(n);
      mast.classList.add('pmast'); draw();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      const s = Math.max(1.8, gap * 0.58);
      ctx.fillStyle = 'rgba(255,255,255,.26)';
      ctx.beginPath();
      for (let i = 0; i < n; i++) { const dx = px[i] - hx[i], dy = py[i] - hy[i]; if (dx * dx + dy * dy < 4) ctx.rect(px[i], py[i], s, s); }
      ctx.fill();
      ctx.fillStyle = 'rgba(34,211,238,.75)';
      ctx.beginPath();
      for (let i = 0; i < n; i++) { const dx = px[i] - hx[i], dy = py[i] - hy[i]; if (dx * dx + dy * dy >= 4) ctx.rect(px[i], py[i], s * .9, s * .9); }
      ctx.fill();
    };

    const step = () => {
      const r = R(), r2 = r * r; let moving = false;
      for (let i = 0; i < n; i++) {
        const dx = px[i] - mx, dy = py[i] - my, d2 = dx * dx + dy * dy;
        if (d2 < r2) { const d = Math.sqrt(d2) || 1, f = (1 - d / r) * 6; vx[i] += (dx / d) * f + (Math.random() - .5) * 2.4; vy[i] += (dy / d) * f + (Math.random() - .5) * 2.4 - .6; }
        vx[i] = (vx[i] + (hx[i] - px[i]) * .035) * .88; vy[i] = (vy[i] + (hy[i] - py[i]) * .035) * .88;
        px[i] += vx[i]; py[i] += vy[i];
        if (!moving && (Math.abs(vx[i]) > .05 || Math.abs(vy[i]) > .05 || Math.abs(px[i] - hx[i]) > .5)) moving = true;
      }
      draw();
      if ((moving || mx > -9000) && visible && !dead) raf = requestAnimationFrame(step); else running = false;
    };
    const kick = () => { if (!running && n) { running = true; raf = requestAnimationFrame(step); } };
    const onMove = (e: PointerEvent) => { const b = cv.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top; kick(); };
    const onLeave = () => { mx = my = -9999; kick(); };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    hero.addEventListener('pointercancel', onLeave);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
    io.observe(hero);
    let rt = 0; const onResize = () => { clearTimeout(rt); rt = window.setTimeout(build, 200); };
    addEventListener('resize', onResize);
    (document.fonts?.ready ?? Promise.resolve()).then(() => { if (!dead) build(); });
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', onResize); hero.removeEventListener('pointermove', onMove); hero.removeEventListener('pointerleave', onLeave); hero.removeEventListener('pointercancel', onLeave); cv.remove(); mast.classList.remove('pmast'); };
  }, []);
  return null;
}
