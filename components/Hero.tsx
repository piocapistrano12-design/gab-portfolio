import { C } from '@/lib/colors';
import ParticleMast from './ParticleMast';
const facts: [string, string][] = [
  ['Builds', 'Websites and web apps'],
  ['Designs', 'Interfaces and brand visuals'],
  ['Certified', 'TESDA Computer Systems Servicing NC II'],
  ['Based in', 'Philippines, open to remote'],
];
const links = [['about', 'About', ''], ['skills', 'Skills', ''], ['work', 'Work', ''], ['training', 'Certification', 'Cert.'], ['contact', 'Contact', '']];

export default function Hero() {
  return (
    <header className="hero band" id="top">
      <nav aria-label="Main">
        <ul>{links.map(([id, l, sh]) => <li key={id}><a href={`#${id}`} aria-label={sh ? l : undefined}>{sh ? <><span className="full">{l}</span><span className="short" aria-hidden="true">{sh}</span></> : l}</a></li>)}</ul>
      </nav>
      <div className="mast" aria-hidden="true">PORTFOLIO</div>
      <ParticleMast />
      <div className="wrap cover">
        <div className="who">
          <h1>Gab</h1>
          <p>Web developer and designer who builds and fixes the computers and networks it all runs on.</p>
          <div className="acts"><a className="btn fill" href="#work">See my work</a><a className="btn" href="#contact">Hire me</a></div>
        </div>
        <div className="photo">
          <div className="disc" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="photo.webp" alt="Portrait of Gab in a dark suit and navy tie" fetchPriority="high" decoding="async" />
          <span className="badge b1"><b className="bi" style={{ background: C.cyan }}>&lt;/&gt;</b><span>Web developer<small>Next.js · React · PHP</small></span></span>
          <span className="badge b2"><b className="bi" style={{ background: C.pink }}>Aa</b><span>Designer<small>UI · brands · Figma</small></span></span>
          <span className="badge b3"><b className="bi" style={{ background: C.green }}>II</b><span>NC II certified<small>TESDA · CSS</small></span></span>
        </div>
        <dl className="facts">{facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div>
    </header>
  );
}
