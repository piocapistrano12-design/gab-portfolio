'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { skills, skillInfo } from '@/lib/data';
import Cursor, { lastInput, motionOK, inView, placeOn, ping } from './Cursor';

type Group = keyof typeof skills;
const panels: { g: Group; title: string; text: string; icon: React.ReactNode }[] = [
  { g: 'dev', title: 'Development', text: 'Responsive, accessible sites and web apps, from landing pages to dynamic back ends.',
    icon: <svg className="ic" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" style={{ fill: 'var(--cob)' }} /><path d="M19 16l-8 8 8 8M29 16l8 8-8 8" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg> },
  { g: 'design', title: 'Design', text: 'Interfaces, layouts and identities that make a site easy to use and easy to remember.',
    icon: <svg className="ic" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" style={{ fill: 'var(--led)' }} /><circle cx="20" cy="20" r="8" fill="#fff" /><rect x="22" y="22" width="14" height="14" rx="2" fill="none" stroke="#fff" strokeWidth="3" /></svg> },
  { g: 'hw', title: 'Hardware and networking', text: 'The core competencies of Computer Systems Servicing NC II:',
    icon: <svg className="ic" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#0b1433" /><rect x="14" y="14" width="20" height="20" rx="2" fill="none" stroke="#7d98ff" strokeWidth="3" /><path d="M19 10v4M24 10v4M29 10v4M19 34v4M24 34v4M29 34v4M10 19h4M10 24h4M10 29h4M34 19h4M34 24h4M34 29h4" stroke="#7d98ff" strokeWidth="2.5" /></svg> },
  { g: 'support', title: 'Assistant and automation', text: 'Brief working knowledge for keeping a small team or business organised and visible online.',
    icon: <svg className="ic" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="#0e7490" /><path d="M14 30l6-6 5 5 9-10" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx="34" cy="19" r="3" fill="#a5f3fc" /></svg> },
];
/** Extra key rows shown under a panel's main keys, with a level label. */
const extra: Partial<Record<Group, { g: Group; label: string }>> = { hw: { g: 'iot', label: 'Basic knowledge: microcontrollers and electronics' } };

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
  const [lit, setLit] = useState<Record<string, string>>({});
  const box = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);

  const press = useCallback((g: Group, name: string) => {
    setDown(name); setLit(l => ({ ...l, [g]: name })); clack();
  }, []);
  const tap = useCallback((g: Group, name: string) => { press(g, name); window.setTimeout(() => setDown(d => (d === name ? null : d)), 150); }, [press]);

  /* Type a letter while the skills are on screen to press the matching key. */
  useEffect(() => {
    const cycle: Record<string, number> = {};
    const all = (Object.keys(skills) as Group[]).flatMap(g => skills[g].map(n => [g === 'iot' ? 'hw' : g, n] as [Group, string]));
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || !/^[a-z]$/i.test(e.key) || !box.current) return;
      const r = box.current.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      if (document.querySelector('#pd.open')) return;
      const l = e.key.toLowerCase(), m = all.filter(([, n]) => n.toLowerCase().startsWith(l)); if (!m.length) return;
      cycle[l] = ((cycle[l] ?? -1) + 1) % m.length; const [g, n] = m[cycle[l]]; tap(g, n);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tap]);

  /* "Try me" cursor: when the visitor pauses here, it taps a few keys to show they are pressable. */
  useEffect(() => {
    if (!motionOK()) return;
    let timer = 0, alive = true, ki = 0;
    const loop = () => {
      if (!alive) return;
      const c = hint.current!, sec = box.current!;
      if (!inView(sec) || Date.now() - lastInput.t < 3000) { c.classList.remove('show'); timer = window.setTimeout(loop, 1200); return; }
      const keys = [...sec.querySelectorAll<HTMLButtonElement>('.key')];
      ki = (ki + 3 + Math.floor(Math.random() * 4)) % keys.length; const k = keys[ki];
      c.classList.add('show'); placeOn(c, k, sec, 0.55, 0.6);
      timer = window.setTimeout(() => {
        if (Date.now() - lastInput.t < 3000) return loop();
        ping(c); tap(k.dataset.g as Group, k.dataset.n!); timer = window.setTimeout(loop, 900);
      }, 950);
    };
    timer = window.setTimeout(loop, 2500);
    return () => { alive = false; clearTimeout(timer); };
  }, [tap]);

  return (
    <div ref={box} style={{ position: 'relative' }}>
      <div className="sec-h rv"><h2>Skills</h2><p>Four toolkits that meet in one person. Press the keys, or type on your keyboard.</p></div>
      <div className="cols">
        {panels.map(({ g, title, text, icon }, pi) => (
          <article key={g} className="panel rv" style={{ ['--d' as string]: `${pi * 0.12}s` }}>
            {icon}
            <h3>{title}</h3>
            <p>{text}</p>
            {g === 'support' && <span className="lvl">Brief knowledge</span>}
            <div className="keys">
              {skills[g].map(n => (
                <button key={n} type="button" data-g={g} data-n={n}
                  className={`key${g === 'hw' ? ' wide' : ''}${down === n ? ' down' : ''}${lit[g] === n ? ' lit' : ''}`}
                  onPointerDown={() => press(g, n)} onPointerUp={() => setDown(null)} onPointerLeave={() => setDown(d => (d === n ? null : d))}
                  onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) press(g, n); }} onKeyUp={() => setDown(null)}>
                  <span>{n}</span>
                </button>
              ))}
            </div>
            {extra[g] && (() => { const x = extra[g]!; return (
              <>
                <span className="lvl">{x.label}</span>
                <div className="keys">
                  {skills[x.g].map(n => (
                    <button key={n} type="button" data-g={g} data-n={n}
                      className={`key${down === n ? ' down' : ''}${lit[g] === n ? ' lit' : ''}`}
                      onPointerDown={() => press(g, n)} onPointerUp={() => setDown(null)} onPointerLeave={() => setDown(d => (d === n ? null : d))}
                      onKeyDown={e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) press(g, n); }} onKeyUp={() => setDown(null)}>
                      <span>{n}</span>
                    </button>
                  ))}
                </div>
              </>); })()}
            <div className="lcd" aria-live="polite">
              {lit[g] ? <><b>{short(lit[g])}</b> {skillInfo[lit[g]]}</> : <><b>&gt;</b> press a key</>}
            </div>
          </article>
        ))}
      </div>
      <Cursor ref={hint} name="Try me" color="#ff6a2b" className="demo" />
    </div>
  );
}
