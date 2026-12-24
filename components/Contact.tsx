'use client';
import { useRef, useState } from 'react';
import { projects } from '@/lib/data';
import { LINKEDIN, SOCIALS } from '@/lib/site';
import IdBadge from './IdBadge';

/** Fill these in to show them: rows and buttons stay hidden while a value is empty. */
const EMAIL = '';
const PHONE = '';
const RESUME = '';
const MESSENGER = 'https://m.me/gab.capistrano.2024'; // same account as the Facebook link below
const info: [string, string][] = [['Name', 'Gabriel Pio M. Capistrano (Gab)'], ['Location', 'Philippines (UTC+8)'], ['Languages', 'English, Filipino']];
const live = projects.filter(p => p.live);
export default function Contact() {
  const [copied, setCopied] = useState('Copy');
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied('Copied'); } catch { setCopied('Select to copy'); }
    setTimeout(() => setCopied('Copy'), 2000);
  };
  const [peek, setPeek] = useState(-1);
  const pic = useRef<HTMLDivElement>(null);
  const follow = (e: React.PointerEvent<HTMLElement>) => { const el = pic.current, b = e.currentTarget.getBoundingClientRect(); if (el && e.pointerType === 'mouse') el.style.transform = `translate(${e.clientX - b.left}px,${e.clientY - b.top}px)`; };
  return (
    <section className="band" id="contact">
      <div className="wrap">
        <div className="ct">
          <div className="ct-say">
            <h2>Let&apos;s work together</h2>
            <p>Need a website, a design, or a computer that works properly? Send me a message.</p>
            <div className="ct-b">
              <a className="btn fill" href={MESSENGER} target="_blank" rel="noreferrer">Message me on Messenger</a>
              {EMAIL ? <a className="btn" href={`mailto:${EMAIL}`}>Email me</a> : <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">Message me on LinkedIn</a>}
            </div>
          </div>
          <IdBadge />
        </div>
        <div className="ct-grid">
          <div className="rv">
            <h3>Personal info</h3>
            <dl>
              {info.slice(0, 2).map(([t, d]) => <Row key={t} t={t} d={d} />)}
              {EMAIL && <Row t="Email" d={<>{EMAIL}<button type="button" onClick={copy} className="copy">{copied}</button></>} />}
              {PHONE && <Row t="Phone" d={PHONE} />}
              <Row t="Resume" d={RESUME
                ? <a href={RESUME} target="_blank" rel="noreferrer">View resume</a>
                : <span className="soft">Full work history, education, training and references. Available on request: message me and I&apos;ll send a copy.</span>} />
              {info.slice(2).map(([t, d]) => <Row key={t} t={t} d={d} />)}
            </dl>
            <ul className="socials" aria-label="Social media and code">
              {SOCIALS.map(s => (
                <li key={s.n}><a href={s.u} target="_blank" rel="noreferrer"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d={s.d} /></svg><span><b>{s.n}</b><small>{s.h}</small></span></a></li>
              ))}
            </ul>
          </div>
          <div className="rv ct-sites" style={{ ['--d' as string]: '.1s' }} onPointerMove={follow} onPointerLeave={() => setPeek(-1)}>
            <h3>Sites you can open</h3>
            <ul>
              {live.map((p, i) => (
                <li key={p.t} onPointerEnter={e => { if (e.pointerType === 'mouse') setPeek(i); }}><a href={p.live} target="_blank" rel="noreferrer"><b>{p.t}</b><svg className="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 15 15 5M7 5h8v8" /></svg></a></li>
              ))}
            </ul>
            <div className={`peek${peek >= 0 ? ' on' : ''}`} ref={pic} aria-hidden="true"><div>{live.map((p, i) => <img key={p.t} src={p.shots[0]} alt="" loading="lazy" width="320" height="200" className={i === peek ? 'on' : ''} />)}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Row({ t, d }: { t: string; d: React.ReactNode }) {
  return <div><dt>{t}</dt><dd>{d}</dd></div>;
}
