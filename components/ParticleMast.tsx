'use client';
import { useEffect } from 'react';

/** Turns the PORTFOLIO masthead into particles. They fly in and form the letters, scatter away from the pointer,
 *  carry a slow band of light, and blow apart as the hero scrolls away (and re-form on the way back).
 *  The DOM text stays for layout and the intro; it just goes transparent. */
export default function ParticleMast() {
  useEffect(() => {
    const mast = document.querySelector<HTMLElement>('.mast');
    const hero = document.querySelector<HTMLElement>('.hero');
    if (!mast || !hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const PAD = 160; // room below and above the letters for flying particles
    const cv = document.createElement('canvas');
    cv.className = 'mast-cv'; cv.setAttribute('aria-hidden', 'true');
    mast.appendChild(cv);
    const ctx = cv.getContext('2d')!;
    let W = 0, H = 0, dpr = 1, n = 0, gap = 4;
    let px: Float32Array, py: Float32Array, hx: Float32Array, hy: Float32Array, vx: Float32Array, vy: Float32Array, rx: Float32Array, ry: Float32Array;
    let mx = -9999, my = -9999, raf = 0, visible = true, dead = false, born = false, off = 0, next = 0, sweep = -1;

    const build = () => {
      const cs = getComputedStyle(mast);
      dpr = Math.min(devicePixelRatio || 1, 2); W = mast.offsetWidth; H = mast.offsetHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round((H + PAD * 2) * dpr);
      cv.style.top = `${-PAD}px`; cv.style.height = `${H + PAD * 2}px`;
      const oc = document.createElement('canvas'); oc.width = Math.ceil(W); oc.height = Math.ceil(H);
      const o = oc.getContext('2d')!;
      o.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      (o as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = cs.letterSpacing;
      o.textBaseline = 'alphabetic'; o.fillStyle = '#fff';
      const m = o.measureText('PORTFOLIO');
      const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
      o.fillText('PORTFOLIO', (W - m.width) / 2, (H + asc - desc) / 2);
      const data = o.getImageData(0, 0, oc.width, oc.height).data;
      gap = Math.max(2, Math.round(parseFloat(cs.fontSize) / 44));
      const xs: number[] = [], ys: number[] = [];
      for (let y = 0; y < oc.height; y += gap) for (let x = 0; x < oc.width; x += gap) if (data[(y * oc.width + x) * 4 + 3] > 120) { xs.push(x); ys.push(y); }
      n = xs.length; hx = Float32Array.from(xs); hy = Float32Array.from(ys);
      vx = new Float32Array(n); vy = new Float32Array(n); rx = new Float32Array(n); ry = new Float32Array(n);
      for (let i = 0; i < n; i++) { rx[i] = (Math.random() - 0.5) * 2; ry[i] = Math.random(); }
      px = Float32Array.from(hx); py = Float32Array.from(hy);
      if (!born) { for (let i = 0; i < n; i++) { px[i] = hx[i] + rx[i] * W * 0.35; py[i] = hy[i] + (ry[i] - 0.4) * H * 2.4; } born = true; }
      mast.classList.add('pmast'); kick();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, PAD * dpr); ctx.clearRect(0, -PAD, W, H + PAD * 2);
      const s = Math.max(1.3, gap * 0.62), fade = 1 - off * 0.75, wave = sweep * (W + 500) - 250;
      const lr2 = (W * 0.16) ** 2, bright = new Path2D(), base = new Path2D(), away = new Path2D(), near = new Path2D();
      for (let i = 0; i < n; i++) {
        const dx = px[i] - hx[i], dy = py[i] - hy[i];
        if (dx * dx + dy * dy >= 9) away.rect(px[i], py[i], s * 0.9, s * 0.9);
        else if (sweep >= 0 && Math.abs(px[i] + py[i] * 0.6 - wave) < 90) bright.rect(px[i] - s * 0.15, py[i] - s * 0.15, s * 1.3, s * 1.3);
        else if ((px[i] - mx) ** 2 + (py[i] - my) ** 2 < lr2 * (0.35 + ry[i] * 0.65)) near.rect(px[i], py[i], s * 1.1, s * 1.1); // lit by the pointer, with a ragged edge
        else base.rect(px[i], py[i], s, s);
      }
      ctx.globalAlpha = fade;
      ctx.fillStyle = 'rgba(214,224,255,.62)'; ctx.fill(base);
      ctx.fillStyle = 'rgba(103,232,249,.85)'; ctx.fill(near);
      ctx.fillStyle = 'rgba(165,243,252,.95)'; ctx.fill(bright);
      ctx.fillStyle = 'rgba(34,211,238,.8)'; ctx.fill(away);
      ctx.globalAlpha = 1;
    };

    const step = (now: number) => {
      raf = 0;
      if (!visible || dead) return;
      off = Math.max(0, Math.min(1, scrollY / (hero.offsetHeight * 0.75)));
      if (!next) next = now + 2600;
      if (now > next) { sweep = (now - next) / 1900; if (sweep > 1) { sweep = -1; next = now + 4200; } }
      const r = Math.max(70, W * 0.07), r2 = r * r, blow = off * off;
      for (let i = 0; i < n; i++) {
        const tx = hx[i] + rx[i] * blow * W * 0.3, ty = hy[i] - ry[i] * blow * H * 1.8;
        const dx = px[i] - mx, dy = py[i] - my, d2 = dx * dx + dy * dy;
        if (d2 < r2) { const d = Math.sqrt(d2) || 1, f = (1 - d / r) * 6; vx[i] += (dx / d) * f + (Math.random() - 0.5) * 2.4; vy[i] += (dy / d) * f + (Math.random() - 0.5) * 2.4 - 0.6; }
        const k = 0.02 + ry[i] * 0.025; // each particle has its own pull, so the word gathers unevenly
        vx[i] = (vx[i] + (tx - px[i]) * k) * 0.87; vy[i] = (vy[i] + (ty - py[i]) * k) * 0.87;
        px[i] += vx[i]; py[i] += vy[i];
      }
      draw(); kick();
    };
    const kick = () => { if (!raf && visible && !dead && n) raf = requestAnimationFrame(step); };
    const onMove = (e: PointerEvent) => {
      const b = mast.getBoundingClientRect(); mx = e.clientX - b.left; my = e.clientY - b.top;
      if (e.pointerType === 'mouse') { hero.style.setProperty('--px', (e.clientX / innerWidth - 0.5).toFixed(3)); hero.style.setProperty('--py', (e.clientY / innerHeight - 0.5).toFixed(3)); }
    };
    const onLeave = () => { mx = my = -9999; hero.style.setProperty('--px', '0'); hero.style.setProperty('--py', '0'); };
    hero.addEventListener('pointermove', onMove, { passive: true });
    hero.addEventListener('pointerleave', onLeave);
    hero.addEventListener('pointercancel', onLeave);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; kick(); });
    io.observe(hero);
    let rt = 0; const onResize = () => { clearTimeout(rt); rt = window.setTimeout(() => { if (mast.offsetWidth !== W) build(); }, 200); };
    addEventListener('resize', onResize);
    /* wait for the terminal intro, so the letters gather while someone is watching */
    const start = () => { if (dead) return; if (document.documentElement.classList.contains('intro-on')) { rt = window.setTimeout(start, 150); return; } build(); };
    (document.fonts?.ready ?? Promise.resolve()).then(start);
    return () => { dead = true; clearTimeout(rt); cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', onResize); hero.removeEventListener('pointermove', onMove); hero.removeEventListener('pointerleave', onLeave); hero.removeEventListener('pointercancel', onLeave); cv.remove(); mast.classList.remove('pmast'); };
  }, []);
  return null;
}
