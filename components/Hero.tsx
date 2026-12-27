import { C } from '@/lib/colors';
import ParticleMast from './ParticleMast';

export default function Hero() {
  return (
    <header className="hero band" id="top">
      <div className="mast" aria-hidden="true">PORTFOLIO</div>
      <ParticleMast />
      <div className="wrap cover">
        <div className="who">
          <h1>Gab <span>Gabriel Pio M. Capistrano</span></h1>
        </div>
        <div className="photo">
          <div className="disc" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/photo.webp" alt="Portrait of Gab in a dark suit and navy tie" width="576" height="576" fetchPriority="high" decoding="async" />
          <span className="badge b1"><b className="bi" style={{ background: C.cyan }}>&lt;/&gt;</b><span>Web developer<small>Next.js · React · PHP</small></span></span>
          <span className="badge b2"><b className="bi" style={{ background: C.pink }}>Aa</b><span>Designer<small>UI · brands · Figma</small></span></span>
          <span className="badge b3"><b className="bi" style={{ background: C.green }}>II</b><span>Certified technician<small>TESDA NC II · PCs and networks</small></span></span>
        </div>
        <div className="pitch">
          <p>Web developer and designer who also fixes computers and networks.</p>
          <div className="acts"><a className="btn fill" href="#work">See my work</a><a className="btn" href="#contact">Hire me</a></div>
        </div>
      </div>
    </header>
  );
}
