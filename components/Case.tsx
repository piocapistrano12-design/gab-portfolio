'use client';
import { forwardRef } from 'react';
import type { Project } from '@/lib/data';

export const noteOf = (p: Project) => p.pending ? 'Still in progress. Full details of this system are coming soon.' : p.sample ? 'Sample project: it shows the kind of job I can do. It is not a finished client job.' : '';

/** Full-screen project page. The card's picture grows into the big picture here (see `open` in Work.tsx). */
const Case = forwardRef<HTMLDialogElement, { p: Project; onClose: () => void; onStep: (d: number) => void }>(function Case({ p, onClose, onStep }, ref) {
  const note = noteOf(p);
  return (
    <dialog ref={ref} className="case" aria-labelledby="case-t" onCancel={e => { e.preventDefault(); onClose(); }}>
      <div className="case-in" key={p.t}>
        <div className="case-bar">
          <button type="button" className="btn" onClick={onClose}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" /></svg>Close</button>
          <div>
            <button type="button" className="rnd" aria-label="Previous project" onClick={() => onStep(-1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg></button>
            <button type="button" className="rnd" aria-label="Next project" onClick={() => onStep(1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg></button>
          </div>
        </div>
        <div className="case-hero"><img src={p.shots[0]} alt={`${p.t}. ${p.shotNote}`} width="1200" height="750" /></div>
        <div className="case-top">
          <div>
            <h2 id="case-t">{p.t}</h2>
            <p className="kind">{p.kind}</p>
          </div>
          <div>
            <p className="case-d">{p.d}</p>
            {note && <p className="case-note">{note}</p>}
            {(p.live || p.gh) && <div className="case-links">
              {p.live && <a className="btn fill" href={p.live} target="_blank" rel="noreferrer">Visit live site</a>}
              {p.gh && <a className="btn" href={p.gh} target="_blank" rel="noreferrer">View code on GitHub</a>}
            </div>}
          </div>
        </div>
        {p.shots.length > 1 && <div className="case-shots" tabIndex={0} role="group" aria-label="More pictures">
          {p.shots.slice(1).map((s, i) => <img key={s} src={s} alt={`${p.t}, picture ${i + 2}`} width="1200" height="750" loading="lazy" />)}
        </div>}
        <div className="case-facts">
          <div><h3>{p.sample ? 'What the job covers' : 'What it does'}</h3><ul>{p.f.map(x => <li key={x}>{x}</li>)}</ul></div>
          <dl>
            <div><dt>{p.sample ? 'What I handle' : 'My role'}</dt><dd>{p.role}</dd></div>
            {Object.entries(p.stack).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(', ')}</dd></div>)}
          </dl>
        </div>
        <p className="case-cap">{p.shotNote}</p>
      </div>
    </dialog>
  );
});
export default Case;
