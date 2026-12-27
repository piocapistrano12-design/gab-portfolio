'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { skills, skillInfo } from '@/lib/data';
import Cursor, { cursorsOff, lastInput, motionOK, inView, placeOn, ping } from './Cursor';
import { C } from '@/lib/colors';
import { clamp, glide, ramp } from '@/lib/scroll';

type Group = keyof typeof skills;
type Kit = 'dev' | 'design' | 'hw' | 'support';
/** Toolkits shown as filter tabs; each owns one or more key rows. */
const kits: { k: Kit; title: string; short: string; text: string; color: string; rows: { g: Group; label: string; level?: string; wide?: boolean }[] }[] = [
  { k: 'dev', title: 'Development', short: 'DEV', color: C.cyan, text: 'Responsive, accessible sites and web apps, from landing pages to dynamic back ends.', rows: [{ g: 'dev', label: 'Web development' }] },
  { k: 'design', title: 'Design', short: 'DES', color: C.pink, text: 'Interfaces, layouts and identities that are easy to use and easy to remember.', rows: [{ g: 'design', label: 'UI and brand design' }] },
  { k: 'hw', title: 'Hardware and networking', short: 'HW', color: C.green, text: 'The four core competencies of TESDA Computer Systems Servicing NC II, plus small electronics builds.', rows: [{ g: 'hw', label: 'Computer Systems Servicing NC II', wide: true }, { g: 'iot', label: 'Microcontrollers and electronics', level: 'Basic knowledge' }] },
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

  /* On a phone the whole board is several screens long: start on one toolkit, the tabs hold the rest. */
  useEffect(() => { if (matchMedia('(max-width: 600px)').matches) setKit('dev'); }, []);

  const rip = useRef<(n: string, c: string) => void>(() => {});
  const used = useRef(false); // the visitor has pressed a key: the demo stops
  const [live, setLive] = useState(false);
  const show = useCallback((g: Group, name: string) => { setDown(name); setLit({ g, n: name }); rip.current(name, kits.find(x => x.k === kitOf(g))!.color); }, []);
  const press = useCallback((g: Group, name: string) => { used.current = true; setLive(true); show(g, name); clack(); }, [show]);
  /* Backlight: light spreads across the whole board from the pressed key. */
  const ripple = useCallback((name: string, color: string) => {
    if (!motionOK() || !box.current) return;
    const keys = [...box.current.querySelectorAll<HTMLElement>('.key')], from = keys.find(k => k.dataset.n === name)?.getBoundingClientRect();
    if (!from) return;
    keys.forEach(k => {
      const r = k.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - from.left - from.width / 2, r.top - from.top);
      k.querySelector('.glow')?.animate([{ opacity: 0 }, { opacity: Math.max(0.12, 0.95 - d / 900), offset: 0.3 }, { opacity: 0 }], { duration: 620, delay: d * 0.75, easing: 'ease-out' });
      k.style.setProperty('--wave', color);
    });
  }, []);
  useEffect(() => { rip.current = ripple; }, [ripple]);
  const release = (name: string) => window.setTimeout(() => setDown(d => (d === name ? null : d)), 150);
  const tap = useCallback((g: Group, name: string) => { press(g, name); release(name); }, [press]);

  /* Type a letter while the pointer or focus is on the board to press the matching key; elsewhere, letters are left alone. */
  useEffect(() => {
    const cycle: Record<string, number> = {};
    const all = (Object.keys(skills) as Group[]).flatMap(g => skills[g].map(n => [g, n] as [Group, string]));
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key) || !box.current) return;
      if (!box.current.querySelector('.kb')!.matches(':hover,:focus-within')) return;
      const l = e.key.toLowerCase(), m = all.filter(([, n]) => n.toLowerCase().startsWith(l)); if (!m.length) return;
      cycle[l] = ((cycle[l] ?? -1) + 1) % m.length; const [g, n] = m[cycle[l]]; setKit(k => (k === 'all' || k === kitOf(g) ? k : 'all')); tap(g, n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tap]);

  /* The board lies flat on the desk, then tips up to face the visitor as it scrolls in. */
  useEffect(() => {
    const kb = box.current?.querySelector<HTMLElement>('.kb');
    if (!motionOK() || !kb) return;
    return glide(box.current!, () => { const r = box.current!.getBoundingClientRect(); return clamp((innerHeight - r.top) / (innerHeight * 0.95)); }, p => {
      const lie = 1 - ramp(p, 0.15, 1);
      kb.style.transform = lie > 0.002 ? `perspective(1400px) rotateX(${lie * (innerWidth < 900 ? 24 : 48)}deg) scale(${1 - lie * 0.1})` : 'none';
    });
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
      const keys = [...sec.querySelectorAll<HTMLButtonElement>('.kb-kit:not(.off) .key')]; if (!keys.length) { timer = window.setTimeout(loop, 1200); return; }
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
      <div className="sec-h rv"><h2>Skills</h2><p>{total} skills across four toolkits. Pick a toolkit or press a key.<span className="typ"> You can also point at the board and type a letter.</span></p></div>
      <div className="kb">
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
                        <i className="glow" aria-hidden="true" /><span>{n}</span>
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
