'use client';
import { useState } from 'react';

/** Fill these in to show them: rows and buttons stay hidden while a value is empty. */
const EMAIL = '';
const PHONE = '';
const RESUME = '';
const GH = 'https://github.com/piocapistrano12-design';
const info: [string, string][] = [['Name', 'Gabriel Pio M. Capistrano (Gab)'], ['Location', 'Philippines (UTC+8)'], ['Languages', 'English, Filipino']];
const repos = [
  { n: 'streetwrapping-site', d: 'HTML · Three.js · live on Vercel', u: `${GH}/streetwrapping-site` },
  { n: 'speednshine-website', d: 'JavaScript · Three.js · SMS booking · live on Vercel', u: `${GH}/speednshine-website` },
  { n: 'primo-shine-website', d: 'HTML · Three.js · live on Vercel', u: `${GH}/primo-shine-website` },
  { n: 'BDRRT', d: 'Python · Flask · disaster relief tracker', u: `${GH}/BDRRT` },
];
const box = 'rv flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/[.06] p-6 transition hover:border-cyan/40 hover:bg-white/[.09]';

export default function Contact() {
  const [copied, setCopied] = useState('Copy');
  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopied('Copied'); } catch { setCopied('Select to copy'); }
    setTimeout(() => setCopied('Copy'), 2000);
  };
  return (
    <section className="band relative overflow-hidden bg-[radial-gradient(120%_80%_at_50%_0%,#2b3a66_0%,#1a2238_45%,#0d1220_100%)] text-white" id="contact">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-40 size-[480px] rounded-full bg-cyan/10 blur-3xl" />
      <div className="wrap relative">
        <div className="sec-h rv"><h2>Let&apos;s work together</h2><p className="!text-[var(--c-soft)]">Need a website, a design, or a computer that works properly? Reach out any time.</p></div>
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className={box}>
            <div className="flex items-center gap-3.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="photo.webp" alt="" className="size-16 rounded-full bg-[var(--c-night-lift)] object-cover object-[50%_20%] ring-2 ring-cyan/60" />
              <h3 className="text-[22px]">Personal info</h3>
            </div>
            <dl className="m-0">
              {info.slice(0, 2).map(([t, d]) => <Row key={t} t={t} d={d} />)}
              {EMAIL && <div className="grid grid-cols-[6.5em_minmax(0,1fr)] gap-2.5 border-b border-white/15 py-2">
                <dt className="text-sm text-mist">Email</dt>
                <dd className="m-0 font-semibold [overflow-wrap:anywhere]">{EMAIL}<button type="button" onClick={copy} className="ml-1.5 min-h-6 cursor-pointer text-sm font-semibold text-cyan">{copied}</button></dd>
              </div>}
              {PHONE && <Row t="Phone" d={PHONE} />}
              <div className="grid grid-cols-[6.5em_minmax(0,1fr)] gap-2.5 border-b border-white/15 py-2">
                <dt className="text-sm text-mist">Resume</dt>
                <dd className="m-0">{RESUME
                  ? <a className="font-semibold text-cyan" href={RESUME} target="_blank" rel="noreferrer">View resume</a>
                  : <span className="text-[var(--c-soft)]">Full work history, education, training and references. Available on request: ask through GitHub and I&apos;ll send a copy.</span>}</dd>
              </div>
              {info.slice(2).map(([t, d]) => <Row key={t} t={t} d={d} />)}
            </dl>
          </div>
          <div className={box} style={{ ['--d' as string]: '.12s' }}>
            <h3 className="text-[22px]">Work account</h3>
            <div className="flex items-center gap-3.5">
              <svg viewBox="0 0 24 24" className="size-12 flex-none" aria-hidden="true"><path fill="#fff" d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.6 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z" /></svg>
              <div><strong className="block font-display text-lg [overflow-wrap:anywhere]">piocapistrano12-design</strong><span className="text-sm text-mist">GitHub</span></div>
            </div>
            <ul className="m-0 grid list-none gap-2 p-0">
              {repos.map(r => (
                <li key={r.n}><a href={r.u} target="_blank" rel="noreferrer" className="flex flex-col rounded-xl border border-white/15 bg-white/[.06] px-3 py-2.5 no-underline transition hover:border-cyan/50 hover:bg-white/[.12]"><b className="font-semibold">{r.n}</b><span className="text-[13px] text-[var(--c-soft)]">{r.d}</span></a></li>
              ))}
            </ul>
            <a className="btn mt-auto self-start" href={GH} target="_blank" rel="noreferrer">Open GitHub</a>
          </div>
        </div>
      </div>
    </section>
  );
}
function Row({ t, d }: { t: string; d: string }) {
  return <div className="grid grid-cols-[6.5em_minmax(0,1fr)] gap-2.5 border-b border-white/15 py-2"><dt className="text-sm text-mist">{t}</dt><dd className="m-0 font-semibold">{d}</dd></div>;
}
