'use client';
import { useEffect, useRef, useState } from 'react';
import { projects, type Project } from '@/lib/data';
import { artWithPrefix } from '@/lib/arts';

const N = projects.length;

/** Full-screen detail panel: tech stack by layer, role, features, live and GitHub links. */
export default function ProjectPanel({ index, onClose, onMove }: { index: number | null; onClose: () => void; onMove: (i: number) => void }) {
  const [shown, setShown] = useState<number | null>(index);
  const [vis, setVis] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const back = useRef<Element | null>(null);

  useEffect(() => {
    if (index === null) { setVis(false); document.body.style.overflow = ''; (back.current as HTMLElement | null)?.focus?.(); return; }
    if (shown === null) back.current = document.activeElement;
    setShown(index); document.body.style.overflow = 'hidden';
    const r = requestAnimationFrame(() => { setVis(true); closeBtn.current?.focus(); });
    return () => cancelAnimationFrame(r);
  }, [index]); // eslint-disable-line react-hooks/exhaustive-deps

  const move = (d: number) => { if (shown === null) return; setVis(false); setTimeout(() => onMove((shown + d + N) % N), 180); };

  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  });

  const p = shown === null ? null : projects[shown];
  let k = 0;
  return (
    <div id="pd" role="dialog" aria-modal="true" aria-label="Project details" className={vis && index !== null ? 'open' : ''} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      {p && (
        <div className="pdw">
          <button ref={closeBtn} className="pdx" type="button" aria-label="Close" onClick={onClose}>×</button>
          {p.shots ? <Shots key={p.t} p={p} /> : <div className="pdl"><svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: artWithPrefix(p.art, 'd') }} /></div>}
          <div className="pdr">
            <span className="kind">{p.kind}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
            <span className="role">{p.role}</span>
            <h4>Full tech stack</h4>
            <dl>{Object.entries(p.stack).map(([g, xs]) => (
              <div className="sg" key={g}><dt>{g}</dt><dd>{xs.map(x => <span key={x} style={{ transitionDelay: `${(0.15 + k++ * 0.03).toFixed(2)}s` }}>{x}</span>)}</dd></div>
            ))}</dl>
            <h4>What it does</h4>
            <ul className="feat">{p.f.map(x => <li key={x}>{x}</li>)}</ul>
            <div className="plinks">
              {p.live && <a className="btn fill" href={p.live} target="_blank" rel="noreferrer">Visit live site</a>}
              {p.gh && <a className="btn ghb" href={p.gh} target="_blank" rel="noreferrer">View code on GitHub</a>}
            </div>
            <div className="pdn"><button type="button" onClick={() => move(-1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>Previous</button><button type="button" onClick={() => move(1)}>Next<svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg></button></div>
            {p.sample && <p className="sample">Sample project: it shows the kind of job I do, not a specific client's.</p>}
            {p.pending && <p className="sample">Full stack details are coming soon.</p>}
          </div>
        </div>
      )}
    </div>
  );
}

function Shots({ p }: { p: Project }) {
  const [i, setI] = useState(0);
  const list = p.shots ?? [];
  return (
    <div className="pdl pshots">
      <img className="pmain" src={list[i]} alt={`${p.t}, picture ${i + 1} of ${list.length}`} width="1200" height="750" />
      <div className="pcap">
        {list.length > 1 && <div className="pthumbs">{list.map((src, n) => (
          <button key={src} type="button" aria-label={`Show picture ${n + 1}`} aria-pressed={n === i} onClick={() => setI(n)}><img src={src} alt="" /></button>
        ))}</div>}
        {p.shotNote && <span>{p.shotNote}</span>}
      </div>
    </div>
  );
}
