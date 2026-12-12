'use client';
import { useEffect, useRef, useState } from 'react';
import Cursor, { ping } from './Cursor';
import { C } from '@/lib/colors';

type Step = ['cmd' | 'out' | 'bar' | 'big', string];
const script: Step[] = [
  ['cmd', 'git clone gab/portfolio'], ['out', "Cloning into 'portfolio'… done."],
  ['cmd', 'cd portfolio && npm install'], ['bar', 'installing'], ['out', '✓ added 3 skill sets: development, design, hardware'],
  ['cmd', 'tesda verify --cert "CSS NC II"'], ['out', '✓ National Certificate II · Computer Systems Servicing'],
  ['cmd', 'next build'], ['out', 'compiling layout · optimizing photo · wiring network…'], ['out', '✓ built in 1.2s'],
  ['cmd', 'next start'], ['out', '➜ ready on gab.portfolio'], ['big', "Hi, I'm Gab."],
];
const crew = [{ n: 'Developer', c: C.amber }, { n: 'Designer', c: C.pink }, { n: 'Technician', c: C.green }, { n: 'Visitor', c: C.cyan }];
const TARGETS = 'h1,h2,.btn,nav a,.panel,.key,.slide.on,.ctrl button,.cert,.facts div,.badge,.term';

/** Opening sequence: terminal boot, then four cursors drag the cover into place and keep roaming the page. */
export default function Intro() {
  const [lines, setLines] = useState<{ k: Step[0]; t: string }[]>([]);
  const [phase, setPhase] = useState<'off' | 'term' | 'out' | 'build' | 'roam'>('off');
  const [cursorsOn, setCursorsOn] = useState(true);
  const cur = useRef<(HTMLDivElement | null)[]>([]);
  const timers = useRef<number[]>([]);
  const on = useRef(true);
  const later = (f: () => void, ms: number) => { timers.current.push(window.setTimeout(f, ms)); };
  const clearAll = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  /* Phase 1: terminal */
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!root.classList.contains('intro-on')) { setPhase('roam'); return; }
    setPhase('term');
    let t = 500;
    script.forEach(([k, txt], idx) => {
      if (k === 'cmd') {
        later(() => setLines(l => [...l, { k, t: '' }]), t);
        for (let c = 1; c <= txt.length; c++) later(() => setLines(l => l.map((x, j) => (j === l.length - 1 ? { k, t: txt.slice(0, c) } : x))), t + c * 32);
        t += txt.length * 32 + 260;
      } else if (k === 'bar') {
        later(() => setLines(l => [...l, { k, t: '0' }]), t);
        for (let i = 1; i <= 20; i++) later(() => setLines(l => l.map((x, j) => (j === l.length - 1 ? { k, t: String(i) } : x))), t + i * 45);
        t += 1050;
      } else { later(() => setLines(l => [...l, { k, t: txt }]), t); t += k === 'big' ? 900 : 230; }
      void idx;
    });
    later(() => finishTerm(), t + 300);
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') finishTerm(); };
    window.addEventListener('keydown', esc);
    return () => { clearAll(); window.removeEventListener('keydown', esc); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const finishTerm = () => {
    clearAll(); setPhase('out'); document.documentElement.classList.remove('intro-on');
    later(() => setPhase('build'), 650);
  };

  /* Phase 2: cursors drag the hero pieces in, then roam */
  useEffect(() => {
    if (phase !== 'build') return;
    const root = document.documentElement, q = (s: string) => document.querySelector<HTMLElement>(s)!;
    const parts: [HTMLElement, number, number][] = [[q('.hero nav'), 0, -170], [q('.who'), -560, 80], [q('.photo'), 60, 520], [q('.facts'), 560, 80]];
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
    later(() => q('.mast').classList.add('grabbed'), 150);
    parts.forEach(([el, dx, dy], i) => {
      const c = cur.current[i]!, t0 = 350 + i * 420; let g = [0, 0];
      later(() => {
        const r = el.getBoundingClientRect(); g = [r.left - dx + r.width * 0.5, r.top - dy + Math.min(36, r.height * 0.3)];
        c.style.setProperty('--t', '.75s'); c.style.transform = `translate(${g[0] + dx}px,${g[1] + dy}px)`;
      }, t0);
      later(() => {
        ping(c); el.classList.add('grabbed'); el.style.transition = `transform 1.1s ${ease},opacity .25s`; el.style.transform = 'translate(0,0)';
        c.style.transition = `transform 1.1s ${ease}`; c.style.transform = `translate(${g[0]}px,${g[1]}px)`;
      }, t0 + 800);
      later(() => { ping(c); c.style.transition = ''; }, t0 + 1950);
    });
    later(() => document.querySelector('.note')?.classList.add('grabbed'), 350 + 3 * 420 + 1900);
    later(finish, 350 + 3 * 420 + 2300);
    return () => clearAll();
  }, [phase]); // eslint-disable-line react-hooks/exhaustive-deps

  /* Phase 3: roaming cursors that point at and highlight things */
  useEffect(() => {
    if (phase !== 'roam' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    on.current = true;
    const ts: number[] = [];
    const pick = () => {
      const vis = [...document.querySelectorAll<HTMLElement>(TARGETS)].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.bottom > 40 && r.top < innerHeight - 40 && r.right > 0 && r.left < innerWidth; });
      return vis.length ? vis[Math.floor(Math.random() * vis.length)] : null;
    };
    const move = (i: number) => {
      const el = cur.current[i]; if (!on.current || !el) return;
      const t = pick(); let x: number, y: number;
      if (t) { const r = t.getBoundingClientRect(); x = r.left + r.width * (0.2 + Math.random() * 0.6); y = Math.max(10, r.top) + Math.min(r.height, innerHeight - r.top) * (0.25 + Math.random() * 0.5); }
      else { x = Math.random() * innerWidth; y = Math.random() * innerHeight; }
      x = Math.max(8, Math.min(innerWidth - 110, x)); y = Math.max(8, Math.min(innerHeight - 40, y));
      const dur = 0.8 + Math.random() * 0.8; el.style.setProperty('--t', `${dur}s`); el.style.transform = `translate(${x}px,${y}px)`;
      clearTimeout(ts[i]);
      ts[i] = window.setTimeout(() => {
        if (t && Math.random() < 0.6 && !t.classList.contains('poke')) { ping(el); t.style.setProperty('--pc', crew[i].c); t.classList.add('poke'); setTimeout(() => t.classList.remove('poke'), 900); }
        ts[i] = window.setTimeout(() => move(i), 900 + Math.random() * 1600);
      }, dur * 1000);
    };
    crew.forEach((_, i) => setTimeout(() => move(i), i * 250));
    let last = 0;
    const onScroll = () => { const n = Date.now(); if (!on.current || n - last < 700) return; last = n; crew.forEach((_, i) => setTimeout(() => move(i), i * 120)); };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { on.current = false; ts.forEach(clearTimeout); window.removeEventListener('scroll', onScroll); };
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
      {phase === 'roam' && <aside aria-label="Display options"><button id="ctog" type="button" role="switch" aria-checked={cursorsOn} onClick={() => setCursorsOn(v => !v)}><i aria-hidden="true" />Cursors {cursorsOn ? 'on' : 'off'}</button></aside>}
    </>
  );
}
