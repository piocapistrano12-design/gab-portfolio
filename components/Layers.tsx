'use client';
import { useEffect, useRef } from 'react';
import { clamp, glide, ramp } from '@/lib/scroll';

const parts = [
  { say: 'I design it,', d: 'Interfaces, layouts and identities that are easy to use and easy to remember.' },
  { say: 'build it,', d: 'Responsive, accessible sites and web apps, from landing pages to dynamic back ends.' },
  { say: 'and keep the machines behind it running.', d: 'Assembly, operating systems, networks, servers and repairs.' },
];
const code: [string, string][] = [
  ['t', '<section'], ['a', ' id='], ['s', '"hero"'], ['t', '>\n'],
  ['t', '  <canvas'], ['a', ' data-model='], ['s', '"car.glb"'], ['t', ' />\n'],
  ['t', '  <h1>'], ['x', 'Your car, reborn'], ['t', '</h1>\n'],
  ['t', '  <p>'], ['x', 'Wrapping, paint protection film\n     and detailing in San Pablo City.'], ['t', '</p>\n'],
  ['t', '  <a'], ['a', ' class='], ['s', '"cta"'], ['a', ' href='], ['s', '"#book"'], ['t', '>\n'],
  ['x', '    Book your wrap\n'], ['t', '  </a>\n'], ['t', '</section>'],
];

/** One of Gab's sites taken apart by scrolling: the finished page lifts off its wireframe, the wireframe off the code,
 *  the code off the machine, then it all closes up again. The sentence beside it lights up with the layer on show. */
export default function Layers() {
  const sec = useRef<HTMLElement>(null), iso = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sec.current!, box = iso.current!;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.classList.add('live');
    const layers = [...box.children] as HTMLElement[], says = [...el.querySelectorAll<HTMLElement>('.lx-say li')];
    return glide(el, () => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); }, p => {
      const shut = ramp(p, 0.88, 1), open = ramp(p, 0.02, 0.2) * (1 - shut);
      const f = (ramp(p, 0.2, 0.3) + ramp(p, 0.42, 0.52) + ramp(p, 0.64, 0.74)) * (1 - shut); // which layer is on show, 0 to 3
      const gap = Math.min(innerWidth * 0.17, 150), dive = Math.min(f, 1), mid = 1.5 * gap * open * (1 - dive); // mid keeps the whole pile centred
      box.style.transform = `rotateX(${open * (54 - dive * 16)}deg) rotateZ(${open * (-34 + dive * 14)}deg) scale(${1 - 0.14 * open * (1 - dive)})`;
      layers.forEach((l, i) => {
        const rel = i - f;
        l.style.transform = `translateZ(${rel < 0 ? -rel * gap * 1.7 : -rel * gap * open - rel + mid}px)`;
        l.style.opacity = String(rel < 0 ? clamp(1 + rel * 1.25) : 1);
        l.style.setProperty('--shade', String(clamp(rel, 0, 2) * 0.3 * open));
      });
      says.forEach((s, i) => { const all = shut > 0.3 || f < 0.3; s.classList.toggle('on', all || (f > i + 0.5 && f <= i + 1.5)); s.classList.toggle('all', all); });
    });
  }, []);

  return (
    <section className="lx" id="how" ref={sec} aria-label="What I do">
      <div className="lx-pin">
        <h2 className="vh">I design it, build it, and keep the machines behind it running.</h2>
        <ul className="lx-say">
          {parts.map(p => <li key={p.say}><b aria-hidden="true">{p.say}</b><p>{p.d}</p></li>)}
        </ul>
        <div className="lx-stage" aria-hidden="true">
          <div className="lx-iso" ref={iso}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="lx-l"><img src="projects/streetwrapping-1.webp" alt="" width="1200" height="750" /></div>
            <div className="lx-l lx-wire">
              <svg viewBox="0 0 1200 750"><g fill="none" stroke="currentColor" strokeWidth="3">
                <rect x="30" y="10" width="1140" height="56" rx="28" /><rect x="46" y="24" width="70" height="28" rx="6" /><path d="M794 38h50M868 38h58M952 38h44M1014 38h46" strokeWidth="9" /><rect x="1074" y="18" width="86" height="40" rx="20" />
                <path d="M170 110h870v150H170z M170 110l870 150M1040 110L170 260" opacity=".55" />
                <path d="M85 420c60-80 190-110 300-120 130-90 320-130 480-90 110 25 150 60 160 110 25 70 10 130-20 160l-130 30-330 80-370 0c-60-20-110-90-90-170z" /><circle cx="530" cy="500" r="88" /><circle cx="530" cy="500" r="30" /><circle cx="985" cy="410" r="62" /><circle cx="985" cy="410" r="20" />
                <rect x="1042" y="184" width="120" height="432" rx="16" /><path d="M1072 222h60M1072 264h60M1072 306h60M1072 348h60M1072 390h60M1072 432h60M1072 474h60M1072 516h60M1072 558h60" strokeWidth="7" />
                <rect x="50" y="530" width="330" height="186" rx="18" /><path d="M72 584h170M72 616h130" strokeWidth="16" /><path d="M72 654h270M72 676h240" strokeWidth="6" />
                <rect x="900" y="680" width="130" height="42" rx="21" fill="currentColor" /><rect x="1040" y="680" width="122" height="42" rx="21" />
              </g><g stroke="currentColor" strokeWidth="1.5" strokeDasharray="7 7" opacity=".5"><path d="M50 0v750M1162 0v750M0 698h1200" /></g></svg>
            </div>
            <div className="lx-l lx-code"><pre>{code.map(([k, t], i) => <span key={i} className={k}>{t}</span>)}</pre></div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <div className="lx-l"><img src="projects/pc-build.webp" alt="" width="1200" height="750" loading="lazy" /></div>
          </div>
        </div>
        <p className="lx-note">Shown: my StreetWrapping site. The wireframe and code are simplified, and the PC is a 3D render.</p>
      </div>
    </section>
  );
}
