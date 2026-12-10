const facts: [string, string][] = [
  ['Builds', 'Websites and web apps'],
  ['Designs', 'Interfaces and brand visuals'],
  ['Certified', 'TESDA Computer Systems Servicing NC II'],
  ['Based in', 'Philippines, open to remote'],
];
const links = [['about', 'About'], ['skills', 'Skills'], ['work', 'Work'], ['training', 'Certification'], ['contact', 'Contact']];

export default function Hero() {
  return (
    <header className="hero band" id="top">
      <nav aria-label="Main">
        <ul>{links.map(([id, l]) => <li key={id}><a href={`#${id}`}>{l}</a></li>)}</ul>
      </nav>
      <div className="mast" aria-hidden="true">PORT<span>FOLIO</span></div>
      <div className="wrap cover">
        <div className="who">
          <h1>Gab</h1>
          <p>Web developer and designer who builds and fixes the computers and networks it all runs on.</p>
          <div className="acts"><a className="btn fill" href="#work">See my work</a><a className="btn" href="#contact">Hire me</a></div>
        </div>
        <div className="photo">
          <div className="ring" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="arch"><img src="photo.webp" alt="Portrait of Gab in a dark suit and navy tie" /></div>
          <span className="badge b1"><b style={{ background: 'var(--cob)' }}>&lt;/&gt;</b>Web developer</span>
          <span className="badge b2"><b style={{ background: 'var(--led)' }}>Aa</b>Designer</span>
          <span className="badge b3"><b style={{ background: '#0b1433' }}>II</b>NC II certified</span>
        </div>
        <dl className="facts">{facts.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      </div>
      <p className="note">Email, phone, resume link and the two hardware projects are sample content for now.</p>
    </header>
  );
}
