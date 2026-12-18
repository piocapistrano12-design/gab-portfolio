'use client';
import { useEffect, useRef } from 'react';

/** A patch of grid around the pointer that bulges like a lens, stretches along fast moves and ripples on click.
 *  Pointer-only (no touch), off under reduced motion; sleeps when the pointer rests. */
const S = 28, R = 190, STEP = 7;
const DARK = '.hero,.work,#contact,footer,#intro';

export default function WarpGrid() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer: fine)').matches) return;
    const g = cv.getContext('2d'); if (!g) return;
    let w = 0, h = 0, dpr = 1, raf = 0, frame = 0;
    let mx = -999, my = -999, sx = -999, sy = -999, vx = 0, vy = 0, a = 0, on = false, onDark = true;
    const rings: { x: number; y: number; t: number }[] = [];
    const size = () => {
      dpr = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight;
      cv.width = w * dpr; cv.height = h * dpr; g.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const shade = () => {
      const el = document.elementFromPoint(mx, my);
      onDark = document.documentElement.dataset.theme === 'dark'
        || (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches)
        || !!el?.closest(DARK);
    };
    // Where a grid point lands after the warp.
    const warp = (px: number, py: number, now: number): [number, number, number] => {
      const dx = px - sx, dy = py - sy, d = Math.hypot(dx, dy) || 1;
      if (d >= R) return [px, py, 0];
      const f = 1 - d / R, f2 = f * f;
      let push = f2 * 22;
      for (const r of rings) {
        const age = (now - r.t) / 1000, rr = age * 420, rd = Math.hypot(px - r.x, py - r.y);
        push += Math.sin((rd - rr) * 0.09) * 14 * Math.max(0, 1 - age / 0.9) * Math.exp(-Math.abs(rd - rr) / 40);
      }
      return [px + (dx / d) * push + vx * f2 * 1.6, py + (dy / d) * push + vy * f2 * 1.6, f];
    };
    const draw = (now: number) => {
      raf = 0;
      sx += (mx - sx) * 0.2; sy += (my - sy) * 0.2;
      vx = vx * 0.82 + (mx - sx) * 0.18; vy = vy * 0.82 + (my - sy) * 0.18;
      a += ((on ? 1 : 0) - a) * 0.12;
      while (rings.length && now - rings[0].t > 900) rings.shift();
      if (++frame % 12 === 0) shade();
      g.clearRect(0, 0, w, h);
      if (a > 0.01) {
        const col = onDark ? '34,211,238' : '14,116,144';
        g.lineWidth = 1;
        const x0 = Math.floor((sx - R) / S) * S, y0 = Math.floor((sy - R) / S) * S;
        // One pass for vertical lines, one for horizontal, each line drawn as short fading segments.
        for (const vert of [true, false]) {
          for (let k = vert ? x0 : y0; k <= (vert ? sx : sy) + R; k += S) {
            let prev: [number, number, number] | null = null;
            for (let t = (vert ? sy : sx) - R; t <= (vert ? sy : sx) + R; t += STEP) {
              const p = vert ? warp(k, t, now) : warp(t, k, now);
              if (prev && (p[2] > 0 || prev[2] > 0)) {
                const f = (p[2] + prev[2]) / 2;
                g.strokeStyle = `rgba(${col},${(Math.pow(f, 1.4) * (onDark ? 0.6 : 0.7) * a).toFixed(3)})`;
                g.beginPath(); g.moveTo(prev[0], prev[1]); g.lineTo(p[0], p[1]); g.stroke();
              }
              prev = p;
            }
          }
        }
      }
      const busy = Math.abs(mx - sx) + Math.abs(my - sy) > 0.3 || Math.abs(vx) + Math.abs(vy) > 0.05 || rings.length || Math.abs((on ? 1 : 0) - a) > 0.01;
      if (busy) raf = requestAnimationFrame(draw);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      if (!on && sx < -900) { sx = e.clientX; sy = e.clientY; }
      mx = e.clientX; my = e.clientY; on = true; wake();
    };
    const down = (e: PointerEvent) => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') { rings.push({ x: e.clientX, y: e.clientY, t: performance.now() }); wake(); } };
    const leave = () => { on = false; wake(); };
    const scroll = () => { if (on) { shade(); wake(); } };
    size(); shade();
    addEventListener('resize', size);
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerdown', down, { passive: true });
    addEventListener('scroll', scroll, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', size); removeEventListener('pointermove', move);
      removeEventListener('pointerdown', down); removeEventListener('scroll', scroll);
      document.documentElement.removeEventListener('pointerleave', leave);
    };
  }, []);
  return <canvas ref={ref} id="warp" aria-hidden="true" />;
}
