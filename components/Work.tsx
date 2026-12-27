'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { nameOf, projects, slugOf } from '@/lib/data';
import Cursor, { cursorsOff, lastInput, motionOK, inView, placeOn } from './Cursor';
import { C } from '@/lib/colors';
import { flushSync } from 'react-dom';
import Case, { Ext, noteOf } from './Case';

const N = projects.length;

/** Projects as an overlapping 3D stack: drag, swipe, arrows or click; details of the front card show below it. */
export default function Work() {
  const track = useRef<HTMLDivElement>(null);
  const slides = useRef<HTMLElement[]>([]);
  const hint = useRef<HTMLDivElement>(null);
  const sec = useRef<HTMLElement>(null);
  const st = useRef({ pos: Math.min(1, N - 1), down: false, sx: 0, sp: 0, moved: false, tx: 0, ty: 0 });
  const [cur, setCur] = useState(st.current.pos);
  const dlg = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const home = useRef(''); // the home page's own title, put back when a project closes

  const step = () => { const w = track.current?.clientWidth ?? 800; return Math.min(w * (w < 600 ? 0.2 : 0.3), 420); };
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
      if (cursorsOff() || !inView(track.current!) || Date.now() - lastInput.t < 3500) { c.classList.remove('show'); timer = window.setTimeout(loop, 1200); return; }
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

  /* The front card's picture grows into the full-screen project page, and shrinks back on close. */
  const morph = (open: boolean) => {
    const d = dlg.current!, root = document.documentElement;
    const card = slides.current[cur]?.querySelector<HTMLElement>('.shot'), big = d.querySelector<HTMLElement>('.case-hero');
    const apply = () => { if (open) { d.showModal(); d.scrollTop = 0; } else { d.close(); opener.current?.focus({ preventScroll: true }); } root.classList.toggle('case-on', open); };
    const vt = (document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } }).startViewTransition;
    if (!vt || !motionOK() || !card || !big) return apply();
    const [from, to] = open ? [card, big] : [big, card];
    if (!open) d.scrollTop = 0;
    root.classList.add('vt-case'); from.style.viewTransitionName = 'shot';
    vt.call(document, () => { from.style.viewTransitionName = ''; apply(); to.style.viewTransitionName = 'shot'; })
      .finished.finally(() => { to.style.viewTransitionName = ''; root.classList.remove('vt-case'); });
  };
  /* Every open project has its own address, so it can be shared and the Back button closes it. */
  const url = (i: number) => `/work/${slugOf(projects[i])}/`;
  const label = (i?: number) => { document.title = i === undefined ? home.current : `${nameOf(projects[i])} | Gabriel Pio M. Capistrano (Gab)`; };
  const openCase = () => { history.pushState(null, '', url(cur)); label(cur); morph(true); };
  const stepCase = (d: number) => { const i = (cur + d + N) % N; flushSync(() => go(i)); dlg.current!.scrollTop = 0; history.replaceState(null, '', url(i)); label(i); if (document.activeElement === document.body) dlg.current!.querySelector<HTMLElement>('#case-t')!.focus({ preventScroll: true }); /* the strip that was pressed is gone */ };
  /* From a project straight to the contact buttons. */
  const hire = () => { dlg.current!.close(); document.documentElement.classList.remove('case-on'); history.replaceState(null, '', '/#contact'); label(); const c = document.getElementById('contact')!; c.scrollIntoView({ behavior: 'instant' }); c.querySelector('a')?.focus({ preventScroll: true }); };
  const onPop = useRef(() => {});
  useEffect(() => { home.current = document.title; }, []);
  useEffect(() => {
    onPop.current = () => {
      const i = projects.findIndex((_, k) => location.pathname === url(k)), open = dlg.current!.open;
      label(i < 0 ? undefined : i);
      if (i < 0) { if (open) morph(false); } else { if (i !== cur) flushSync(() => go(i)); if (!open) morph(true); }
    };
  });
  useEffect(() => { const f = () => onPop.current(); addEventListener('popstate', f); return () => removeEventListener('popstate', f); }, []);
  const p = projects[cur], note = noteOf(p);

  return (
    <section className="band work" id="work" ref={sec}
      onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--sx', `${e.clientX - r.left}px`); e.currentTarget.style.setProperty('--sy', `${e.clientY - r.top}px`); e.currentTarget.classList.add('lit');
        e.currentTarget.querySelectorAll<HTMLElement>('.spot').forEach(el => { const b = el.getBoundingClientRect(); el.style.setProperty('--lx', `${e.clientX - b.left}px`); el.style.setProperty('--ly', `${e.clientY - b.top}px`); }); }}
      onPointerLeave={e => e.currentTarget.classList.remove('lit')}>
      {/* the section takes on the light of the project in front */}
      <div className="glowbox" aria-hidden="true">{projects.map((q, i) => Math.abs(i - cur) < 2 && <img key={q.t} src={q.shots[0]} alt="" className={i === cur ? 'on' : ''} />)}</div>
      <div className="wide-h">
        <h2>Projects</h2>
        <p>Drag, swipe or use the arrows. Open the front card for the full story.</p>
      </div>
      <Marquee cur={cur} pick={i => go(i)} />
      <div className="track" ref={track} tabIndex={0} role="group" aria-label="Project gallery. Left and right arrows change the project, Enter opens it"
        onPointerDown={e => { if (e.button > 0) return; const s = st.current; s.down = true; s.moved = false; s.sx = e.clientX; s.sp = s.pos; }}
        onKeyDown={e => { if (e.key === 'Enter' && e.target === e.currentTarget) { e.preventDefault(); openCase(); } if (e.key === 'ArrowRight') { e.preventDefault(); go(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur - 1); } }}
        onDragStart={e => e.preventDefault()}>
        {projects.map((q, i) => (
          <article key={q.t} className={`slide spot${i === cur ? ' on' : ''}`} ref={el => { if (el) slides.current[i] = el; }}
            onClick={() => { if (st.current.moved) return; if (i !== cur) go(i); else openCase(); }}>
            <img className="shot dm" src={q.shots[0]} alt={i === cur ? `${q.t}. ${q.shotNote}` : ''} loading="lazy" draggable={false} width="1200" height="750" />
            <div className="sb">
              <h3>{q.t}</h3>
              <span className="kind">{q.kind}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="ctrl">
        <button type="button" aria-label="Previous project" onClick={() => go(cur - 1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg></button>
        <div className="bar"><i style={{ width: `${((cur + 1) / N) * 100}%` }} /></div>
        <span className="count" aria-live="polite">{cur + 1} of {N}<span className="vh">: {nameOf(p)}</span></span>
        <button type="button" aria-label="Next project" onClick={() => go(cur + 1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg></button>
      </div>
      <div className="gist" key={p.t}>
        <p>{p.d}</p>
        <div>
          {note && <p className="gist-n">{note}</p>}
          <div className="gist-b">
            <button type="button" className="btn fill" ref={opener} onClick={openCase}>Open project</button>
            {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Visit live site<Ext /></a>}
          </div>
        </div>
      </div>
      <Case ref={dlg} p={p} next={projects[(cur + 1) % N]} onClose={() => history.back()} onStep={stepCase} onHire={hire} />
      <Cursor ref={hint} name="Drag me" color={C.cyan} className="demo" />
    </section>
  );
}

/** Where each kind of work starts on the strip. Pressing a name brings its first project to the front. */
const GROUPS = [{ name: 'Websites', from: 'Speed N Shine Auto Spa' }, { name: 'Apps and games', from: 'BDRRT: Barangay Disaster Relief Resource Tracker' }, { name: 'Computers and networks', from: 'Office network setup' }];

/** Every project as a logo (or a plain name when it has none) on a looping strip; picking one brings it to the front. */
function Marquee({ cur, pick }: { cur: number; pick: (i: number) => void }) {
  const [paused, setPaused] = useState(false);
  const go = (i: number) => { pick(i); document.querySelector('#work .track')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); };
  const list = (copy: boolean) => projects.flatMap((p, i) => { const g = GROUPS.find(x => x.from === p.t); return g ? [head(g.name, i, copy), item(p, i, copy)] : [item(p, i, copy)]; });
  const head = (name: string, i: number, copy: boolean) => (
    <li key={`${copy ? 'c' : 'o'}g${i}`} aria-hidden={copy || undefined}><button type="button" tabIndex={copy ? -1 : undefined} className="mq-g" onClick={() => go(i)}>{name}</button></li>
  );
  const item = (p: typeof projects[number], i: number, copy: boolean) => (
    <li key={`${copy ? 'c' : 'o'}${i}`} aria-hidden={copy || undefined}>
      <button type="button" tabIndex={copy ? -1 : undefined} className={i === cur ? 'on' : ''} aria-pressed={copy ? undefined : i === cur}
        onClick={() => go(i)}>
        {p.logo ? <img src={p.logo} alt="" height="36" loading="lazy" draggable={false} /> : <b className="mq-ic" aria-hidden="true" />}
        <span>{nameOf(p)}</span>
      </button>
    </li>
  );
  return (
    <div className="mq-wrap">
      <div className={`mq${paused ? ' paused' : ''}`} role="group" aria-label="All projects">
        <ul className="mq-run">{list(false)}{list(true)}</ul>
      </div>
      <button type="button" className="mq-pause" aria-pressed={paused} aria-label={paused ? 'Play the project strip' : 'Pause the project strip'} onClick={() => setPaused(v => !v)}>
        {paused ? <svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11l9-5.5z" /></svg> : <svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.5v11M13 4.5v11" /></svg>}
      </button>
    </div>
  );
}
