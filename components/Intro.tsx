'use client';
import { useEffect, useRef, useState } from 'react';
import Cursor, { ping } from './Cursor';
import { C } from '@/lib/colors';

type Step = ['cmd' | 'out' | 'bar' | 'big', string];
const script: Step[] = [
  ['cmd', 'npm install'], ['bar', 'installing'], ['out', '✓ added 3 skill sets: development, design, hardware'],
  ['cmd', 'tesda verify --cert "NC II"'], ['out', '✓ National Certificate II · Computer Systems Servicing'],
  ['cmd', 'next start'], ['out', '➜ ready on gab.portfolio'], ['big', "Hi, I'm Gab."],
];
const crew = [{ n: 'Developer', c: C.amber }, { n: 'Designer', c: C.pink }, { n: 'Technician', c: C.green }, { n: 'Visitor', c: C.cyan }];
const TARGETS = 'h1,h2:not(.vh),.btn,.key,.slide.on,.ctrl button,.badge,.lx-say li.on b,.steps .dot,.mc-list .on,.sheet a,.idb-case,.ct-sites a';

type Spot = { x: number; y: number };
type Box = { l: number; t: number; r: number; b: number };
const hits = (a: Box, b: Box) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
const LW = 104, LH = 44; // a cursor with its label, in px
const cursorBox = ({ x, y }: Spot): Box => ({ l: x - 2, t: y - 2, r: x + LW, b: y + LH });
const onScreen = (r: DOMRect) => r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth;

/** Gab's face in every portrait on screen, as boxes. */
const faces = () => [...document.querySelectorAll('img[src="/photo.webp"]')].map(e => e.getBoundingClientRect()).filter(onScreen)
  .map(r => ({ l: r.left + r.width * 0.26, t: r.top, r: r.right - r.width * 0.26, b: r.top + r.height * 0.7 }));
/** Everything a visitor reads or presses: each line of text, and whole buttons. */
const busy = (): Box[] => {
  const out: DOMRect[] = [];
  document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,small,strong,em,.count,.krow-l').forEach(e => {
    if (!onScreen(e.getBoundingClientRect())) return;
    const g = document.createRange(); g.selectNodeContents(e); out.push(...g.getClientRects());
  });
  document.querySelectorAll('a,button,.badge,.mast,.kb-lcd').forEach(e => out.push(e.getBoundingClientRect()));
  return out.filter(onScreen).map(r => ({ l: r.left, t: r.top, r: r.right, b: r.bottom }));
};
/** A free place for a cursor, next to something worth pointing at. It never rests on text, a button, a face or another cursor,
 *  and never crosses a face on the way. With no free place, only its arrow shows, at the edge of the screen. */
function restingPlace(pick: () => HTMLElement | null, from: Spot, others: Spot[]): Spot & { t: HTMLElement | null } {
  const face = faces(), full = [...busy(), ...face, ...others.filter(Boolean).map(cursorBox)];
  const free = (p: Spot) => {
    const b = cursorBox(p);
    if (b.l < 0 || b.t < 0 || b.r > innerWidth || b.b > innerHeight || full.some(o => hits(b, o))) return false;
    for (let k = 1; k < 12; k++) { const c = cursorBox({ x: from.x + (p.x - from.x) * k / 12, y: from.y + (p.y - from.y) * k / 12 }); if (face.some(o => hits(c, o))) return false; }
    return true;
  };
  for (let n = 0; n < 6; n++) {
    const t = pick(); if (!t) break;
    const r = t.getBoundingClientRect(), mid = r.top + r.height / 2;
    const near = [{ x: r.right + 6, y: mid }, { x: r.right + 6, y: r.top }, { x: r.right - 30, y: r.bottom + 6 }, { x: r.left + r.width / 2, y: r.bottom + 6 }, { x: r.left + 6, y: r.bottom + 6 }, { x: r.right - 60, y: r.top - LH - 6 }, { x: r.left - LW - 6, y: mid }].filter(free);
    if (near.length) return { ...near[Math.floor(Math.random() * near.length)], t };
  }
  for (let n = 0; n < 24; n++) { const p = { x: Math.random() * (innerWidth - LW), y: Math.random() * (innerHeight - LH) }; if (free(p)) return { ...p, t: null }; }
  return { x: innerWidth - 12, y: from.y, t: null };
}

/** Opening sequence, about 4 seconds and once per visitor (see the boot script in app/layout.tsx):
 *  terminal boot, then four cursors drag the cover into place and keep roaming the page. */
export default function Intro() {
  const [lines, setLines] = useState<{ k: Step[0]; t: string }[]>([]);
  const [phase, setPhase] = useState<'off' | 'term' | 'out' | 'build' | 'roam'>('off');
  const [cursorsOn, setCursorsOn] = useState(true);
  const cur = useRef<(HTMLDivElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const on = useRef(true);
  const later = (f: () => void, ms: number) => { timers.current.push(window.setTimeout(f, ms)); };
  const clearAll = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  useEffect(() => { document.documentElement.classList.toggle('nocur', !cursorsOn); }, [cursorsOn]);
  useEffect(() => { try { if (localStorage.getItem('cursors') === 'off') setCursorsOn(false); } catch {} }, []);
  const flip = () => { try { localStorage.setItem('cursors', cursorsOn ? 'off' : 'on'); } catch {} setCursorsOn(!cursorsOn); };

  /* Phase 1: terminal */
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!root.classList.contains('intro-on')) { setPhase('roam'); return; }
    setPhase('term');
    let t = 200;
    script.forEach(([k, txt], idx) => {
      if (k === 'cmd') {
        later(() => setLines(l => [...l, { k, t: '' }]), t);
        for (let c = 1; c <= txt.length; c++) later(() => setLines(l => l.map((x, j) => (j === l.length - 1 ? { k, t: txt.slice(0, c) } : x))), t + c * 9);
        t += txt.length * 9 + 90;
      } else if (k === 'bar') {
        later(() => setLines(l => [...l, { k, t: '0' }]), t);
        for (let i = 1; i <= 20; i++) later(() => setLines(l => l.map((x, j) => (j === l.length - 1 ? { k, t: String(i) } : x))), t + i * 20);
        t += 450;
      } else { later(() => setLines(l => [...l, { k, t: txt }]), t); t += k === 'big' ? 550 : 110; }
      void idx;
    });
    later(() => finishTerm(), t);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') finishTerm(); };
    window.addEventListener('keydown', esc);
    return () => { clearAll(); window.removeEventListener('keydown', esc); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const finishTerm = () => {
    clearAll(); setPhase('out'); document.documentElement.classList.remove('intro-on');
    later(() => setPhase('build'), 350);
  };

  /* Phase 2: cursors drag the hero pieces in, then roam */
  useEffect(() => {
    if (phase !== 'build') return;
    const root = document.documentElement, q = (s: string) => document.querySelector<HTMLElement>(s)!;
    const parts: [HTMLElement, number, number][] = [[q('.topnav > div'), 0, -170], [q('.who'), -560, 80], [q('.photo'), 60, 520], [q('.pitch'), 520, 80]];
    const ease = 'cubic-bezier(.65,0,.25,1)';
    let over = false;
    const finish = () => {
      if (over) return; over = true; clearAll();
      parts.forEach(([el]) => { el.style.transition = ''; el.style.transform = ''; el.classList.remove('grabbed'); });
      root.classList.remove('build'); setPhase('roam');
    };
    (window as unknown as { __skipBuild?: () => void }).__skipBuild = finish;
    parts.forEach(([el, dx, dy]) => { el.style.transition = 'none'; el.style.transform = `translate(${dx}px,${dy}px)`; });
    cur.current.forEach((c, i) => { if (c) { c.style.setProperty('--t', '0s'); c.style.transform = `translate(${i % 2 ? innerWidth + 40 : -40}px,${innerHeight * (0.2 + i * 0.2)}px)`; } });
    later(() => q('.mast').classList.add('grabbed'), 50);
    parts.forEach(([el, dx, dy], i) => {
      const c = cur.current[i]!, t0 = 60 + i * 130; let g = [0, 0];
      later(() => {
        const r = el.getBoundingClientRect(); g = [r.left - dx + r.width * 0.5, r.top - dy + Math.min(36, r.height * 0.3)];
        c.style.setProperty('--t', '.35s'); c.style.transform = `translate(${g[0] + dx}px,${g[1] + dy}px)`;
      }, t0);
      later(() => {
        ping(c); el.classList.add('grabbed'); el.style.transition = `transform .65s ${ease},opacity .2s`; el.style.transform = 'translate(0,0)';
        c.style.transition = `transform .65s ${ease}`; c.style.transform = `translate(${g[0]}px,${g[1]}px)`;
      }, t0 + 370);
      later(() => { ping(c); c.style.transition = ''; }, t0 + 1030);
    });
    later(finish, 1400);
    return () => clearAll();
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Phase 3: roaming cursors that point at and highlight things */
  useEffect(() => {
    if (phase !== 'roam' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    on.current = true;
    const ts: number[] = [];
    const spots: Spot[] = [];
    const pick = () => {
      const vis = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 40 && r.top < innerHeight - 40 && r.right > 0 && r.left < innerWidth; });
      return vis.length ? vis[Math.floor(Math.random() * vis.length)] : null;
    };
    const move = (i: number) => {
      const el = cur.current[i]; if (!on.current || !el) return;
      if (document.querySelector('dialog[open]')) { ts[i] = window.setTimeout(() => move(i), 1500); return; } // an open project covers the page
      const m = new DOMMatrix(getComputedStyle(el).transform); // where it is now, also when a move was cut short
      const { t, x, y } = restingPlace(pick, { x: m.e, y: m.f }, spots.filter((_, j) => j !== i)); spots[i] = { x, y };
      const dur = 0.8 + Math.random() * 0.8; el.style.setProperty('--t', `${dur}s`); el.style.transform = `translate(${x}px,${y}px)`;
      clearTimeout(ts[i]);
      ts[i] = window.setTimeout(() => {
        if (t && Math.random() < 0.6 && !t.classList.contains('poke')) { ping(el); t.style.setProperty('--pc', crew[i].c); t.classList.add('poke'); setTimeout(() => t.classList.remove('poke'), 900); }
        ts[i] = window.setTimeout(() => move(i), 900 + Math.random() * 1600);
      }, dur * 1000);
    };
    crew.forEach((_, i) => setTimeout(() => move(i), i * 250));
    /* The page slides under the cursors while scrolling: labels fade out, then each cursor finds a new free place. */
    let settle = 0; const box = cur.current[0]?.parentElement;
    const onScroll = () => { box?.classList.add('quiet'); clearTimeout(settle); settle = window.setTimeout(() => { crew.forEach((_, i) => move(i)); box?.classList.remove('quiet'); }, 180); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { on.current = false; ts.forEach(clearTimeout); clearTimeout(settle); window.removeEventListener('scroll', onScroll); };
  }, [phase, cursorsOn]);

  const showCursors = phase === 'build' || (phase === 'roam' && cursorsOn);
  return (
    <>
      <div id="intro" className={phase === 'out' ? 'out' : ''} hidden={phase !== 'term' && phase !== 'out'} onClick={e => { if (e.target === e.currentTarget) finishTerm(); }}>
        <div className="iw">
          <div className="ib"><i /><i /><i /><span>gab@portfolio: ~</span></div>
          <div className="ic2">
            {lines.map((l, i) => (
              <div key={i}>
                {l.k === 'cmd' && <><span className="p">$</span> {l.t}{i === lines.length - 1 && <span className="cur" />}</>}
                {l.k === 'bar' && <span className="ibar">[{'█'.repeat(+l.t)}{'░'.repeat(20 - +l.t)}] {+l.t * 5}%</span>}
                {l.k === 'out' && <span className={l.t.startsWith('✓') ? 'ok' : l.t.startsWith('➜') ? 'w' : 'dim'}>{l.t}</span>}
                {l.k === 'big' && <div className="big">{l.t}</div>}
              </div>
            ))}
          </div>
        </div>
        <button className="skip" type="button" onClick={finishTerm}>Skip intro</button>
      </div>
      <div id="cursors" aria-hidden="true" style={{ display: showCursors ? '' : 'none' }}>
        {crew.map((w, i) => <Cursor key={w.n} ref={el => { cur.current[i] = el; }} name={w.n} color={w.c} />)}
      </div>
      {phase === 'build' && <button id="skipb" type="button" onClick={() => (window as unknown as { __skipBuild?: () => void }).__skipBuild?.()}>Skip intro</button>}
      {phase === 'roam' && <aside aria-label="Display options"><button id="ctog" type="button" role="switch" aria-checked={cursorsOn} onClick={flip}><i aria-hidden="true" />Cursors {cursorsOn ? 'on' : 'off'}</button></aside>}
    </>
  );
}
