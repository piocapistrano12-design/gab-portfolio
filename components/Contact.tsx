'use client';
import { useState } from 'react';
import IdBadge from './IdBadge';

/** Fill these in to show them: rows and buttons stay hidden while a value is empty. */
const EMAIL = '';
const PHONE = '';
const RESUME = '';
const GH = 'https://github.com/piocapistrano12-design';
const SOCIALS = [
  { n: 'Instagram', h: '@_gottaluvgabo', u: 'https://www.instagram.com/_gottaluvgabo/', d: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.2.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z' },
  { n: 'Facebook', h: 'gab.capistrano.2024', u: 'https://www.facebook.com/gab.capistrano.2024/', d: 'M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1c0 6 4.4 11 10.1 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9V24C19.6 23.1 24 18.1 24 12.1z' },
  { n: 'LinkedIn', h: 'Pio Capistrano', u: 'https://www.linkedin.com/in/pio-capistrano-73a00b168/', d: 'M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm1.8 13.1H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z' },
];
const info: [string, string][] = [['Name', 'Gabriel Pio M. Capistrano (Gab)'], ['Location', 'Philippines (UTC+8)'], ['Languages', 'English, Filipino']];
const repos = [
  { n: 'streetwrapping-site', d: 'HTML · Three.js · live on Vercel', u: `${GH}/streetwrapping-site` },
  { n: 'speednshine-website', d: 'JavaScript · Three.js · SMS booking · live on Vercel', u: `${GH}/speednshine-website` },
  { n: 'primo-shine-website', d: 'HTML · Three.js · live on Vercel', u: `${GH}/primo-shine-website` },
  { n: 'adam-spa-website', d: 'React · Motion · Vite · live on Vercel', u: `${GH}/adam-spa-website` },
  { n: 'wtd-website', d: 'Next.js · React · run club site · live on Vercel', u: `${GH}/wtd-website` },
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
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
          <div className={box}>
            <div className="grid items-start gap-6 sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)]">
              <IdBadge />
              <div>
                <h3 className="text-[22px]">Personal info</h3>
                <dl className="m-0 mt-2">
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
                      : <span className="text-[var(--c-soft)]">Full work history, education, training and references. Available on request: message me on LinkedIn and I&apos;ll send a copy.</span>}</dd>
                  </div>
                  {info.slice(2).map(([t, d]) => <Row key={t} t={t} d={d} />)}
                </dl>
              </div>
            </div>
            <ul className="socials m-0 grid list-none gap-2 p-0 sm:grid-cols-3" aria-label="Social media">
              {SOCIALS.map(s => (
                <li key={s.n}><a href={s.u} target="_blank" rel="noreferrer" className="flex min-h-12 items-center gap-2.5 rounded-xl border border-white/15 bg-white/[.06] px-3 py-2 no-underline transition hover:border-cyan/50 hover:bg-white/[.12]">
                  <svg viewBox="0 0 24 24" className="size-5 flex-none" aria-hidden="true"><path fill="currentColor" d={s.d} /></svg>
                  <span className="min-w-0"><b className="block font-semibold">{s.n}</b><span className="block truncate text-[13px] text-[var(--c-soft)]">{s.h}</span></span>
                </a></li>
              ))}
            </ul>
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
