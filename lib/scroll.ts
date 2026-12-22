export const clamp = (n: number, a = 0, b = 1) => Math.max(a, Math.min(b, n));
/** Smooth 0 to 1 between a and b. */
export const ramp = (p: number, a: number, b: number) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

/** Follows a value with a little lag, so scroll-driven motion glides instead of ticking with the wheel.
 *  `read` gives the target (0 to 1); `draw` gets the eased value. Works only while `el` is near the screen. */
export function glide(el: Element, read: () => number, draw: (p: number) => void) {
  let cur = read(), raf = 0, on = false;
  const tick = () => {
    const to = read(), d = to - cur;
    cur = Math.abs(d) < 0.0005 ? to : cur + d * 0.16;
    draw(cur);
    raf = on && cur !== to ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => { if (on && !raf) raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) kick(); }, { rootMargin: '20% 0px' });
  io.observe(el); draw(cur);
  addEventListener('scroll', kick, { passive: true }); addEventListener('resize', kick);
  return () => { on = false; io.disconnect(); cancelAnimationFrame(raf); removeEventListener('scroll', kick); removeEventListener('resize', kick); };
}
