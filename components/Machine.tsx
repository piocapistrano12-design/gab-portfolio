'use client';
import { useEffect, useRef } from 'react';
import { clamp, glide } from '@/lib/scroll';
import { skills, skillInfo } from '@/lib/data';
import { C } from '@/lib/colors';

/** Where each competency is best on show, and where it gives way to the next, as scroll progress through lib/machine.ts. */
const STOPS = [0.22, 0.47, 0.68, 0.9], ENDS = [0.33, 0.55, 0.76, 1.01];

/** The NC II certificate as a live 3D scene: a PC opens up, joins a network, gets a server and is repaired, one competency at a time.
 *  Three.js loads only when the section is near. Reduced motion, no WebGL or a failed load all keep the still picture. */
export default function Machine() {
  const sec = useRef<HTMLElement>(null), cv = useRef<HTMLCanvasElement>(null), tagBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sec.current!, canvas = cv.current!, stage = canvas.parentElement!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.WebGL2RenderingContext) { el.classList.add('still'); return; }
    const items = [...el.querySelectorAll<HTMLElement>('.mc-list li')], tags: HTMLElement[] = [];
    let scene: ReturnType<typeof import('@/lib/machine')['createMachine']> | null = null;
    let p = 0, raf = 0, on = false, dead = false, asked = false, turn = 0, to = 0, held = false, sx = 0, s0 = 0;

    const frame = (t: number) => {
      raf = 0; if (!scene || !on || dead) return;
      if (!held) to *= 0.96;
      turn += (to - turn) * 0.12;
      scene.draw(p, t / 1000, turn).forEach((g, i) => {
        const s = tags[i] ?? (tags[i] = tagBox.current!.appendChild(document.createElement('span')));
        if (s.textContent !== g.t) s.textContent = g.t;
        const half = s.offsetWidth / 2 + 6;
        s.style.opacity = String(g.a); s.style.setProperty('--tc', g.c ?? C.cyan);
        s.style.transform = `translate(${clamp(g.x, half, stage.clientWidth - half)}px,${g.y}px) translate(-50%,-100%)`;
      });
      raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && scene && on) raf = requestAnimationFrame(frame); };
    const size = () => scene?.resize(stage.clientWidth, stage.clientHeight);
    const load = async () => {
      if (asked) return; asked = true;
      try {
        const { createMachine } = await import('@/lib/machine');
        if (dead) return;
        scene = createMachine(canvas, innerWidth < 760); size(); el.classList.add('ready'); kick();
      } catch { if (!dead) el.classList.add('still'); } // no WebGL: the still picture stays
    };
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: '150% 0px' });
    const seen = new IntersectionObserver(([e]) => { on = e.isIntersecting; kick(); });
    near.observe(el); seen.observe(stage);
    const ro = new ResizeObserver(size); ro.observe(stage);
    const lost = (e: Event) => { e.preventDefault(); scene = null; el.classList.remove('ready'); el.classList.add('still'); };
    canvas.addEventListener('webglcontextlost', lost);

    const stop = glide(el, () => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); }, v => {
      p = v;
      const cur = v < 0.05 ? -1 : ENDS.findIndex(e => v < e);
      items.forEach((li, i) => { li.classList.toggle('on', i === cur); if (i === cur) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
      el.style.setProperty('--p', String(v));
    });

    /* drag sideways to look around; it eases back when let go */
    const down = (e: PointerEvent) => { held = true; sx = e.clientX; s0 = to; };
    const move = (e: PointerEvent) => { if (held) to = clamp(s0 - (e.clientX - sx) * 0.006, -1.5, 1.5); };
    const up = () => { held = false; };
    stage.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { dead = true; cancelAnimationFrame(raf); stop(); near.disconnect(); seen.disconnect(); ro.disconnect(); canvas.removeEventListener('webglcontextlost', lost); stage.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); tags.forEach(t => t.remove()); scene?.dispose(); };
  }, []);

  const jump = (i: number) => { const el = sec.current!; if (!el.classList.contains('ready')) return; scrollTo({ top: el.getBoundingClientRect().top + scrollY + STOPS[i] * (el.offsetHeight - innerHeight), behavior: 'smooth' }); };
  return (
    <section className="mc" ref={sec} aria-labelledby="mc-t">
      <div className="mc-pin">
        <div className="mc-stage" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/machine.webp" alt="" loading="lazy" width="1600" height="1000" />
          <canvas ref={cv} />
          <div className="mc-tags" ref={tagBox} />
        </div>
        <div className="mc-say">
          <h3 id="mc-t">Computer Systems Servicing</h3>
          <p className="meta">National Certificate II · TESDA</p>
          <ol className="mc-list">
            {skills.hw.map((s, i) => (
              <li key={s}><button type="button" onClick={() => jump(i)}>{s}</button><p>{skillInfo[s][0].toUpperCase() + skillInfo[s].slice(1)}</p></li>
            ))}
          </ol>
          <p className="mc-note">Illustration, not a photo.<span className="mc-drag"> Drag it to look around.</span></p>
        </div>
      </div>
    </section>
  );
}
