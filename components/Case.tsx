'use client';
import { forwardRef, type ReactNode } from 'react';
import { nameOf, type Project } from '@/lib/data';

/** Marks a link that opens a new tab. */
export const Ext = () => <><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8" /></svg><span className="vh"> (opens in a new tab)</span></>;

export const noteOf = (p: Project) => p.pending ? 'Still in progress. Full details of this system are coming soon.' : p.sample ? 'Sample project: it shows the kind of job I can do. It is not a finished client job.' : '';

/** The story of one project: used full screen over the home page (below) and as its own page (app/work/[slug]). */
export function CaseBody({ p, page = false, next }: { p: Project; page?: boolean; next: ReactNode }) {
  const note = noteOf(p), H = page ? 'h1' : 'h2', H3 = page ? 'h2' : 'h3';
  return (
    <>
      <div className="case-hero"><img src={p.shots[0]} alt={`${p.t}. ${p.shotNote}`} width="1200" height="750" /></div>
      <p className="case-cap">{p.shotNote}</p>
      <div className="case-top">
        <div>
          <H id="case-t" tabIndex={page ? undefined : -1}>{p.t}</H>
          <p className="kind">{p.kind}</p>
        </div>
        <div>
          <p className="case-d">{p.d}</p>
          {note && <p className="case-note">{note}</p>}
          {(p.live || p.gh) && <div className="case-links">
            {p.live && <a className="btn fill" href={p.live} target="_blank" rel="noreferrer">Visit live site<Ext /></a>}
            {p.gh && <a className="btn" href={p.gh} target="_blank" rel="noreferrer">View code on GitHub<Ext /></a>}
          </div>}
        </div>
      </div>
      {p.shots.length > 1 && <div className="case-shots" tabIndex={0} role="group" aria-label="More pictures">
        {p.shots.slice(1).map((s, i) => <img key={s} src={s} alt={`${p.t}, picture ${i + 2}`} width="1200" height="750" loading="lazy" />)}
      </div>}
      <div className="case-facts">
        <div><H3>{p.sample ? 'What the job covers' : 'What it does'}</H3><ul>{p.f.map(x => <li key={x}>{x}</li>)}</ul></div>
        <dl>
          <div><dt>{p.sample ? 'What I handle' : 'My role'}</dt><dd>{p.role}</dd></div>
          {Object.entries(p.stack).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v.join(', ')}</dd></div>)}
        </dl>
      </div>
      {next}
    </>
  );
}

/** What the "next project" strip shows; the caller wraps it in a link or a button. */
export const NextInner = ({ p }: { p: Project }) => (
  <>
    <span><small>Next project</small><b>{nameOf(p)}</b></span>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={p.shots[0]} alt="" width="1200" height="750" loading="lazy" />
  </>
);

/** Full-screen project page over the home page. The card's picture grows into the big picture here (see `morph` in Work.tsx). */
const Case = forwardRef<HTMLDialogElement, { p: Project; next: Project; onClose: () => void; onStep: (d: number) => void; onHire: () => void }>(function Case({ p, next, onClose, onStep, onHire }, ref) {
  return (
    <dialog ref={ref} className="case" aria-labelledby="case-t" onCancel={e => { e.preventDefault(); onClose(); }}>
      <div className="case-in">
        <div className="case-bar">
          <button type="button" className="btn" onClick={onClose}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5 5 15" /></svg>Close</button>
          <div>
            <button type="button" className="rnd" aria-label="Previous project" onClick={() => onStep(-1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg></button>
            <button type="button" className="rnd" aria-label="Next project" onClick={() => onStep(1)}><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg></button>
            <a className="btn fill" href="/#contact" onClick={e => { e.preventDefault(); onHire(); }}>Hire me</a>
          </div>
          <span className="vh" aria-live="polite">{p.t}</span>
        </div>
        <CaseBody key={p.t} p={p} next={<button type="button" className="case-next" onClick={() => onStep(1)}><NextInner p={next} /></button>} />
      </div>
    </dialog>
  );
});
export default Case;
