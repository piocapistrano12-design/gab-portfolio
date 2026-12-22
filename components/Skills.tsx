'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { skills, skillInfo } from '@/lib/data';
import Cursor, { cursorsOff, lastInput, motionOK, inView, placeOn, ping } from './Cursor';
import { C } from '@/lib/colors';

type Group = keyof typeof skills;
type Kit = 'dev' | 'design' | 'hw' | 'support';
/** Toolkits shown as filter tabs; each owns one or more key rows. */
const kits: { k: Kit; title: string; short: string; text: string; color: string; rows: { g: Group; label: string; level?: string; wide?: boolean }[] }[] = [
  { k: 'dev', title: 'Development', short: 'DEV', color: C.cyan, text: 'Responsive, accessible sites and web apps, from landing pages to dynamic back ends.', rows: [{ g: 'dev', label: 'Web development' }] },
  { k: 'design', title: 'Design', short: 'DES', color: C.pink, text: 'Interfaces, layouts and identities that are easy to use and easy to remember.', rows: [{ g: 'design', label: 'UI and brand design' }] },
  { k: 'hw', title: 'Hardware and networking', short: 'HW', color: C.green, text: 'The four core competencies of TESDA Computer Systems Servicing NC II, plus small electronics builds.', rows: [{ g: 'hw', label: 'CSS NC II competencies', wide: true }, { g: 'iot', label: 'Microcontrollers and electronics', level: 'Basic knowledge' }] },
  { k: 'support', title: 'Assistant and automation', short: 'OPS', color: C.amber, text: 'Keeping a small team or business organised and visible online.', rows: [{ g: 'support', label: 'Admin, automation and teamwork', level: 'Brief knowledge' }] },
];
const kitOf = (g: Group): Kit => (g === 'iot' ? 'hw' : (g as Kit));
const count = (k: Kit) => kits.find(x => x.k === k)!.rows.reduce((n, r) => n + skills[r.g].length, 0);

let actx: AudioContext | null = null;
/** A short filtered-noise "clack", like a mechanical key. */
function clack() {
  try {
    actx = actx || new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const n = actx.sampleRate * 0.03, buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
    const src = actx.createBufferSource(); src.buffer = buf;
    const f = actx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2400 + Math.random() * 600;
    const g = actx.createGain(); g.gain.value = 0.5;
    src.connect(f).connect(g).connect(actx.destination); src.start();
  } catch { /* audio not allowed: stay silent */ }
}
const short = (n: string) => (n.length > 18 ? n.split(' ').slice(0, 2).join(' ') : n);

export default function Skills() {
  const [down, setDown] = useState<string | null>(null);
  const [lit, setLit] = useState<{ g: Group; n: string } | null>(null);
  const [kit, setKit] = useState<Kit | 'all'>('all');
  const box = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  const used = useRef(false); // the visitor has pressed a key: the demo stops
  const [live, setLive] = useState(false);
  const show = useCallback((g: Group, name: string) => { setDown(name); setLit({ g, n: name }); }, []);
  const press = useCallback((g: Group, name: string) => { used.current = true; setLive(true); show(g, name); clack(); }, [show]);
  const release = (name: string) => window.setTimeout(() => setDown(d => (d === name ? null : d)), 150);
  const tap = useCallback((g: Group, name: string) => { press(g, name); release(name); }, [press]);

  /* Type a letter while the skills are on screen to press the matching key. */
  useEffect(() => {
    const cycle: Record<string, number> = {};
    const all = (Object.keys(skills) as Group[]).flatMap(g => skills[g].map(n => [g, n] as [Group, string]));
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key) || !box.current) return;
      const r = box.current.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const l = e.key.toLowerCase(), m = all.filter(([, n]) => n.toLowerCase().startsWith(l)); if (!m.length) return;
      cycle[l] = ((cycle[l] ?? -1) + 1) % m.length; const [g, n] = m[cycle[l]]; setKit(k => (k === 'all' || k === kitOf(g) ? k : 'all')); tap(g, n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tap]);

  /* 3D tilt: each toolkit card leans toward a fine pointer, with a soft glare where the pointer is. */
  useEffect(() => {
    if (!motionOK() || !matchMedia('(hover: hover) and (pointer: fine)').matches || !box.current) return;
    const kits = [...box.current.querySelectorAll<HTMLElement>('.kb-kit')];
    const offs = kits.map(el => {
      let raf = 0;
      const move = (e: PointerEvent) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          el.classList.add('tilt');
          el.style.setProperty('--ry', `${((x - 0.5) * 9).toFixed(2)}deg`);
          el.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`);
          el.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
          el.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
        });
      };
      const leave = () => { cancelAnimationFrame(raf); el.classList.remove('tilt'); el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); };
      el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave);
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
    });
    return () => offs.forEach(f => f());
  }, []);

  /* "Try me" cursor: when the visitor pauses here, it taps a few keys to show they are pressable. */
  useEffect(() => {
    if (!motionOK()) return;
    let timer = 0, alive = true, ki = 0;
    const loop = () => {
      if (!alive) return;
      const c = hint.current!, sec = box.current!;
      if (used.current) { c.classList.remove('show'); return; }
      if (cursorsOff() || !inView(sec) || Date.now() - lastInput.t < 3000) { c.classList.remove('show'); timer = window.setTimeout(loop, 1200); return; }
      const keys = [...sec.querySelectorAll<HTMLButtonElement>('.krow:not(.off) .key')]; if (!keys.length) { timer = window.setTimeout(loop, 1200); return; }
      ki = (ki + 3 + Math.floor(Math.random() * 4)) % keys.length; const k = keys[ki];
      c.classList.add('show'); placeOn(c, k, sec, 0.55, 0.6);
      timer = window.setTimeout(() => {
        if (Date.now() - lastInput.t < 3000) return loop();
        ping(c); show(k.dataset.g as Group, k.dataset.n!); release(k.dataset.n!); timer = window.setTimeout(loop, 900);
      }, 950);
    };
    timer = window.setTimeout(loop, 2500);
    return () => { alive = false; clearTimeout(timer); };
  }, [show]);

  const litKit = lit ? kits.find(x => x.k === kitOf(lit.g))! : null;
  const total = kits.reduce((n, x) => n + count(x.k), 0);

  return (
    <div ref={box} style={{ position: 'relative' }}>
      <div className="sec-h rv"><h2>Skills</h2><p>{total} skills across four toolkits. Pick a toolkit, press a key, or type its first letter on your keyboard.</p></div>
      <div className="kb rv">
        <div className="kb-lcd" aria-live={live ? 'polite' : 'off'} style={{ ['--kc' as string]: litKit?.color ?? C.cyan }}>
          <span className="kb-tag">{litKit ? litKit.short : 'SYS'}</span>
          {lit ? <><b>{lit.n}</b><span className="kb-info">{skillInfo[lit.n]}</span></> : <><b>Ready</b><span className="kb-info">press any key to see what it means</span></>}
        </div>
        <div className="kb-tabs" role="group" aria-label="Filter skills by toolkit">
          <button type="button" className={`kb-tab${kit === 'all' ? ' on' : ''}`} aria-pressed={kit === 'all'} onClick={() => setKit('all')}>
            <i style={{ background: 'linear-gradient(135deg,var(--c-cyan),var(--c-pink),var(--c-green),var(--c-amber))' }} />All<em>{total}</em>
          </button>
          {kits.map(x => (
            <button key={x.k} type="button" className={`kb-tab${kit === x.k ? ' on' : ''}`} aria-pressed={kit === x.k} onClick={() => setKit(x.k)} style={{ ['--kc' as string]: x.color }}>
              <i style={{ background: x.color }} />{x.title}<em>{count(x.k)}</em>
            </button>
          ))}
        </div>
        <div className="kb-body">
          {kits.map(x => (
            <section key={x.k} className={`kb-kit${kit !== 'all' && kit !== x.k ? ' off' : ''}`} style={{ ['--kc' as string]: x.color }} aria-label={x.title}>
              <div className="kb-kit-h"><h3>{x.title}</h3><p>{x.text}</p></div>
              {x.rows.map(r => (
                <div key={r.g} className="krow">
                  <span className="krow-l">{r.label}{r.level && <em>{r.level}</em>}</span>
                  <div className={`keys${r.wide ? ' widekeys' : ''}`}>
                    {skills[r.g].map(n => (
                      <button key={n} type="button" data-g={r.g} data-n={n}
                        className={`key${r.wide ? ' wide' : ''}${down === n ? ' down' : ''}${lit?.n === n ? ' lit' : ''}`}
                        onPointerDown={() => press(r.g, n)} onPointerUp={() => setDown(null)} onPointerLeave={() => setDown(d => (d === n ? null : d))}
                        onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) press(r.g, n); }} onKeyUp={() => setDown(null)}>
                        <span>{n}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          ))}
        </div>
      </div>
      <Cursor ref={hint} name="Try me" color={C.amber} className="demo" />
    </div>
  );
}
