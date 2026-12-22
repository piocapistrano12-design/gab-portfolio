'use client';
import { useEffect, useRef, useState } from 'react';

const lines: [string, string][] = [
  ['$', 'whoami'], ['', 'Gab · web developer · designer · CSS NC II'],
  ['$', 'skills --list'], ['', 'build websites · design interfaces · fix computers and networks'],
  ['$', 'status'], ['ok', 'Available for projects'],
];

function Line({ kind, text }: { kind: string; text: string }) {
  if (kind === '$') return <><span className="p">$</span> {text}</>;
  if (kind === 'ok') return <span className="ok">✓ {text}</span>;
  return <>{text}</>;
}

/** The "What I can do" brief with a terminal that types itself when scrolled into view. */
export default function Brief() {
  const term = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<[string, string][]>(lines);
  const [typing, setTyping] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!document.documentElement.classList.contains('js')) return;
    setShown([]);
    const el = term.current!;
    let timers: number[] = [];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      let t = 300;
      lines.forEach(([k, txt], li) => {
        const speed = k === '$' ? 60 : 14;
        for (let c = 1; c <= txt.length; c++) timers.push(window.setTimeout(() => setTyping([li, c]), t + c * speed));
        t += txt.length * speed;
        timers.push(window.setTimeout(() => { setShown(s => [...s, lines[li]]); setTyping(null); }, t + 20));
        t += k === '$' ? 260 : 420;
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => { io.disconnect(); timers.forEach(clearTimeout); timers = []; };
  }, []);

  return (
    <div className="brief">
      <div className="rv">
        <p className="big">I design it, <em>build it</em>, and keep the machines behind it running.</p>
      </div>
      <div className="term rv" style={{ ['--d' as string]: '.15s' }} ref={term}>
        {/* screen readers get the whole summary at once instead of letters typing in */}
        <p className="vh">{lines.filter(([k]) => k !== '$').map(([, t]) => t).join('. ')}</p>
        <div className="dots" aria-hidden="true"><i /><i /><i /></div>
        <div aria-hidden="true">
          {shown.map(([k, t], i) => <div key={i}><Line kind={k} text={t} /></div>)}
          {typing && <div><Line kind={lines[typing[0]][0]} text={lines[typing[0]][1].slice(0, typing[1])} /><span className="cur" /></div>}
          {!typing && <span className="cur" />}
        </div>
      </div>
    </div>
  );
}
