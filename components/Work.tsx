'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { projects } from '@/lib/data';
import { artWithPrefix } from '@/lib/arts';
import Cursor, { lastInput, motionOK, inView, placeOn } from './Cursor';
import { C } from '@/lib/colors';

const N = projects.length;

/** Projects as an overlapping 3D stack: drag, swipe, arrows or click; details of the front card show below it. */
export default function Work() {
  const track = useRef<HTMLDivElement>(null);
  const slides = useRef<HTMLElement[]>([]);
  const hint = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);
  const st = useRef({ pos: Math.min(1, N - 1), down: false, sx: 0, sp: 0, moved: false, tx: 0, ty: 0 });
  const [cur, setCur] = useState(st.current.pos);
  const [shot, setShot] = useState(0);
  useEffect(() => { setShot(0); }, [cur]);

  const step = () => { const w = track.current?.clientWidth ?? 800; return Math.min(w * (w < 600 ? 0.2 : 0.26), 280); };
  const render = useCallback(() => {
    const { pos, down, tx, ty } = st.current, s1 = step();
    slides.current.forEach((s, i) => {
      if (!s) return;
      const d = i - pos, a = Math.abs(d), sg = Math.sign(d);
      const x = sg * (Math.min(a, 1) * s1 + Math.max(0, a - 1) * s1 * 0.5);
      const tilt = Math.round(pos) === i && !down ? `rotateY(${tx}deg) rotateX(${ty}deg)` : '';
      s.style.transform = `translateX(${x}px) translateZ(${-a * 90}px) rotateY(${-sg * Math.min(a, 1) * 22}deg) ${tilt} scale(${1 - Math.min(a, 3) * 0.11})`;
      s.style.zIndex = String(100 - Math.round(a * 10));
      s.style.opacity = a > 2.7 ? '0' : '1';
      s.style.pointerEvents = a > 2.7 ? 'none' : '';
      s.style.setProperty('--dim', String(Math.min(a, 2.5) * 0.28));
    });
    setCur(Math.round(pos));
  }, []);
  const go = useCallback((i: number) => { const s = st.current; s.pos = Math.max(0, Math.min(N - 1, i)); s.tx = s.ty = 0; render(); }, [render]);

  useEffect(() => {
    const t = track.current!, s = st.current;
    const still = !motionOK();
    const onMove = (e: PointerEvent) => {
      if (s.down) {
        const dx = e.clientX - s.sx;
        if (!s.moved && Math.abs(dx) > 6) { s.moved = true; t.classList.add('drag'); }
        if (s.moved) { let p = s.sp - (dx / step()) * 0.9; if (p < 0) p *= 0.35; if (p > N - 1) p = N - 1 + (p - N + 1) * 0.35; s.pos = p; render(); }
        return;
      }
      if (still || e.pointerType !== 'mouse') return;
      const el = slides.current[Math.round(s.pos)]; if (!el) return;
      const r = el.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { if (s.tx || s.ty) { s.tx = s.ty = 0; render(); } return; }
      s.tx = ((e.clientX - r.left) / r.width - 0.5) * 10; s.ty = -((e.clientY - r.top) / r.height - 0.5) * 8; render();
    };
    const onUp = () => { if (!s.down) return; s.down = false; t.classList.remove('drag'); if (s.moved) go(Math.round(s.pos)); setTimeout(() => { s.moved = false; }, 50); };
    window.addEventListener('pointermove', onMove); window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
    const ro = new ResizeObserver(render); ro.observe(t);
    render();
    return () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); ro.disconnect(); };
  }, [go, render]);

  /* "Drag me" cursor: slides the stack there and back once to show it moves, then stops, so it never changes the project someone is reading. */
  useEffect(() => {
    if (!motionOK()) return;
    let timer = 0, alive = true, dir = 1, shown = 0;
    const box = sec.current!;
    const stop = () => { alive = false; clearTimeout(timer); hint.current?.classList.remove('show', 'grab'); };
    box.addEventListener('pointerdown', stop); box.addEventListener('keydown', stop);
    const loop = () => {
      if (!alive) return;
      if (shown === 2) return stop();
      const c = hint.current!;
      if (!inView(track.current!) || Date.now() - lastInput.t < 3500) { c.classList.remove('show'); timer = window.setTimeout(loop, 1200); return; }
      const i = Math.round(st.current.pos), el = slides.current[i];
      c.classList.add('show'); placeOn(c, el, box, 0.7, 0.35, 0.8);
      timer = window.setTimeout(() => {
        if (Date.now() - lastInput.t < 3500) return loop();
        if (i + dir < 0 || i + dir > N - 1) dir = -dir;
        c.classList.add('grab'); placeOn(c, el, box, 0.7 - dir * 0.45, 0.35, 0.85); go(i + dir); dir = -dir; shown++;
        timer = window.setTimeout(() => { c.classList.remove('grab'); timer = window.setTimeout(loop, 1400); }, 850);
      }, 850);
    };
    timer = window.setTimeout(loop, 3000);
    return () => { stop(); box.removeEventListener('pointerdown', stop); box.removeEventListener('keydown', stop); };
  }, [go]);

  return (
    <section className="band work" id="work" ref={sec}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`); e.currentTarget.classList.add('lit');
        e.currentTarget.querySelectorAll<HTMLElement>('.spot').forEach(el => { const b = el.getBoundingClientRect(); el.style.setProperty('--lx', `${e.clientX - b.left}px`); el.style.setProperty('--ly', `${e.clientY - b.top}px`); }); }}
      onPointerLeave={e => e.currentTarget.classList.remove('lit')}>
      <div className="sec-h rv">
        <h2>Projects I&apos;ve done</h2>
        <p>Drag, swipe or use the arrows. The details of the card in front show below it.</p>
      </div>
      <Marquee cur={cur} pick={i => go(i)} />
      <div className="track" ref={track} tabIndex={0} aria-label="Project gallery, use left and right arrow keys"
        onPointerDown={e => { if (e.button > 0) return; const s = st.current; s.down = true; s.moved = false; s.sx = e.clientX; s.sp = s.pos; }}
        onKeyDown={e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } }}
        onDragStart={e => e.preventDefault()}>
        {projects.map((p, i) => (
          <article key={p.t} className={`slide spot${i === cur ? ' on' : ''}`} ref={el => { if (el) slides.current[i] = el; }}
            onClick={() => { if (st.current.moved) return; if (i !== cur) go(i); }}>
            {p.shots ? <img key={i === cur ? shot : 0} className="shot dm" src={p.shots[i === cur ? Math.min(shot, p.shots.length - 1) : 0]} alt="" loading="lazy" draggable={false} width="1200" height="750" /> : <svg viewBox="0 0 320 200" aria-hidden="true" dangerouslySetInnerHTML={{ __html: artWithPrefix(p.art, `s${i}`) }} />}
            <div className="sb">
              <span className="kind">{p.kind}</span>
              <h3>{p.t}</h3>
            </div>
          </article>
        ))}
      </div>
      <div className="ctrl">
        <button type="button" aria-label="Previous project" onClick={() => go(cur - 1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg></button>
        <div className="bar"><i style={{ width: `${((cur + 1) / N) * 100}%` }} /></div>
        <span className="count" aria-live="polite">{cur + 1} of {N}<span className="vh">: {projects[cur].t.split(":")[0]}</span></span>
        <button type="button" aria-label="Next project" onClick={() => go(cur + 1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg></button>
      </div>
      <Detail i={cur} shot={shot} setShot={setShot} />
      <Cursor ref={hint} name="Drag me" color={C.cyan} className="demo" />
    </section>
  );
}

/** What the front project is, what Gab did on it and what it does. */
function Detail({ i, shot, setShot }: { i: number; shot: number; setShot: (n: number) => void }) {
  const p = projects[i];
  const note = p.pending ? 'Still in progress. Full details of this system are coming soon.' : p.sample ? "Sample project: it shows the kind of job I can do. It is not a finished client job." : '';
  return (
    <div className="pdet" key={p.t}>
      <div className="pdet-main spot">
        <span className="kind">{p.kind}</span>
        <h3>{p.t}</h3>
        <p className="pdet-d">{p.d}</p>
        <dl className="pdet-facts">
          <div><dt>{p.sample ? 'What I handle' : 'My role'}</dt><dd>{p.role}</dd></div>
          <div><dt>Built with</dt><dd>{p.s.join(', ')}</dd></div>
        </dl>
        {(p.live || p.gh) && <div className="pdet-links">
          {p.live && <a className="btn fill" href={p.live} target="_blank" rel="noreferrer">Visit live site</a>}
          {p.gh && <a className="btn ghb" href={p.gh} target="_blank" rel="noreferrer">View code on GitHub</a>}
        </div>}
        {note && <p className="pdet-note">{note}</p>}
      </div>
      <div className="pdet-side spot">
        <h4>{p.sample ? 'What the job covers' : 'What it does'}</h4>
        <ul className="pdet-f">{p.f.map(x => <li key={x}>{x}</li>)}</ul>
        {p.shots && p.shots.length > 1 && <div className="pdet-thumbs" role="group" aria-label="Pictures of this project">
          {p.shots.map((src, n) => (
            <button key={src} type="button" className={n === shot ? 'on' : ''} aria-pressed={n === shot} aria-label={`Show picture ${n + 1} of ${p.shots!.length}`} onClick={() => setShot(n)}>
              <img src={src} alt="" width="120" height="75" loading="lazy" />
            </button>
          ))}
        </div>}
        {p.shotNote && <p className="pdet-cap">{p.shotNote}</p>}
      </div>
    </div>
  );
}

/** Every project as a logo (or a plain name when it has none) on a looping strip; picking one brings it to the front. */
function Marquee({ cur, pick }: { cur: number; pick: (i: number) => void }) {
  const [paused, setPaused] = useState(false);
  const item = (p: typeof projects[number], i: number, copy: boolean) => (
    <li key={`${copy ? 'c' : 'o'}${i}`} aria-hidden={copy || undefined}>
      <button type="button" tabIndex={copy ? -1 : undefined} className={i === cur ? 'on' : ''} aria-pressed={copy ? undefined : i === cur}
        onClick={() => { pick(i); document.querySelector('#work .track')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>
        {p.logo ? <img src={p.logo} alt="" height="36" loading="lazy" draggable={false} /> : <b className="mq-ic" aria-hidden="true" />}
        <span>{p.t.split(':')[0]}</span>
      </button>
    </li>
  );
  return (
    <div className="mq-wrap">
      <div className={`mq${paused ? ' paused' : ''}`} role="group" aria-label="All projects">
        <ul className="mq-run">{projects.map((p, i) => item(p, i, false))}{projects.map((p, i) => item(p, i, true))}</ul>
      </div>
      <button type="button" className="mq-pause" aria-pressed={paused} aria-label={paused ? 'Play the project strip' : 'Pause the project strip'} onClick={() => setPaused(v => !v)}>
        {paused ? <svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" /></svg> : <svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11M13 4.5v11" /></svg>}
      </button>
    </div>
  );
}
