import { C } from '@/lib/colors';
import LitText from './LitText';
const quick: [string, string][] = [['Based in', 'Philippines (UTC+8)'], ['Speaks', 'English, Filipino'], ['Works on', 'Websites, UI, brands, PCs, networks'], ['Open to', 'Freelance, full-time, remote']];
const steps = [
  { t: 'Discover', d: 'Learn the goal, the users and the budget.', i: <><circle cx="13" cy="13" r="8" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M19 19l7 7" stroke={C.cyan} strokeWidth="3" strokeLinecap="round" /></> },
  { t: 'Design', d: 'Wireframes, then a polished design to approve.', i: <><rect x="3" y="5" width="24" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M3 11h24M10 11v14" stroke={C.cyan} strokeWidth="2.5" /></> },
  { t: 'Build', d: 'Clean, responsive code, tested on real devices.', i: <><path d="M11 8l-7 7 7 7M19 8l7 7-7 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M17 5l-4 20" stroke={C.cyan} strokeWidth="2.5" strokeLinecap="round" /></> },
  { t: 'Support', d: 'Launch, hand over and keep it running.', i: <><path d="M20 4a6 6 0 0 0-6 8L5 21l4 4 9-9a6 6 0 0 0 8-6l-4 3-3-3z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" /><circle cx="8" cy="22" r="1.6" fill={C.cyan} /></> },
];
const chips: [string, string, string][] = [['Web developer', C.cyan, 'a1'], ['UI designer', C.pink, 'a2'], ['NC II computer technician', C.green, 'a3']];

export default function About() {
  return (
    <section className="band" id="about">
      <div className="wrap">
        <div className="ab">
          <div className="rv aboutpic">
            <div className="frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="dm" src="/photo.webp" alt="Portrait of Gab" loading="lazy" width="576" height="576" />
            </div>
            {chips.map(([t, c, cls]) => (
              <span key={t} className={`badge ${cls}`}><i className="dot" style={{ background: c }} /><span>{t}</span></span>
            ))}
          </div>
          <div>
            <h2>Hi, I&apos;m Gab.</h2>
            <LitText className="ab-lead" text="I build for the screen and the machine behind it: a web developer and designer from the Philippines, TESDA-certified in Computer Systems Servicing." />
            <div className="rv ab-more">
              <p>That mix means I can take a project from a rough idea to a finished, working product: sketching the layout, designing the look, writing the code, and making sure the computers and network it runs on are set up properly. Clients deal with one person who understands the whole picture.</p>
              <p>I care about websites that load fast on any phone, interfaces people understand without instructions, and hardware built neatly enough to be easy to fix later. When something breaks, I like finding out why.</p>
            </div>
          </div>
        </div>
        <dl className="rv ab-quick">
          {quick.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
        <div className="rv ab-how">
          <h3>How I work</h3>
          <ol className="steps">
            {steps.map(s => (
              <li key={s.t}>
                <span className="dot"><svg viewBox="0 0 30 30" aria-hidden="true">{s.i}</svg></span>
                <h4>{s.t}</h4>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
