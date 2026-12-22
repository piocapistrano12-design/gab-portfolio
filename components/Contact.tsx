'use client';
import { useRef, useState } from 'react';
import { projects } from '@/lib/data';
import IdBadge from './IdBadge';

/** Fill these in to show them: rows and buttons stay hidden while a value is empty. */
const EMAIL = '';
const PHONE = '';
const RESUME = '';
const MESSENGER = 'https://m.me/gab.capistrano.2024'; // same account as the Facebook link below
const GH = 'https://github.com/piocapistrano12-design';
const LINKEDIN = 'https://www.linkedin.com/in/pio-capistrano-73a00b168/';
const SOCIALS = [
  { n: 'Instagram', h: '@_gottaluvgabo', u: 'https://www.instagram.com/_gottaluvgabo/', d: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z' },
  { n: 'Facebook', h: 'gab.capistrano.2024', u: 'https://www.facebook.com/gab.capistrano.2024/', d: 'M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9V24C19.6 23.1 24 18.1 24 12.1z' },
  { n: 'LinkedIn', h: 'Pio Capistrano', u: LINKEDIN, d: 'M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm1.8 13.1H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z' },
  { n: 'GitHub', h: 'piocapistrano12-design', u: GH, d: 'M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z' },
];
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
