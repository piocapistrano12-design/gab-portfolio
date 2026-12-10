const quick: [string, string][] = [['Based in', 'Philippines (UTC+8)'], ['Speaks', 'English, Filipino'], ['Works on', 'Websites, UI, brands, PCs, networks'], ['Open to', 'Freelance, full-time, remote']];
const steps = [
  { t: 'Discover', d: 'Learn the goal, the users and the budget.', i: <><circle cx="13" cy="13" r="8" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M19 19l7 7" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" /></> },
  { t: 'Design', d: 'Wireframes, then a polished design to approve.', i: <><rect x="3" y="5" width="24" height="20" rx="3" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M3 11h24M10 11v14" stroke="#22d3ee" strokeWidth="2.5" /></> },
  { t: 'Build', d: 'Clean, responsive code, tested on real devices.', i: <><path d="M11 8l-7 7 7 7M19 8l7 7-7 7" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M17 5l-4 20" stroke="#22d3ee" strokeWidth="2.5" strokeLinecap="round" /></> },
  { t: 'Support', d: 'Launch, hand over and keep it running.', i: <><path d="M20 4a6 6 0 0 0-6 8L5 21l4 4 9-9a6 6 0 0 0 8-6l-4 3-3-3z" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" /><circle cx="8" cy="22" r="1.6" fill="#22d3ee" /></> },
];
const chips: [string, string, string][] = [['Web developer', '#22d3ee', 'a1'], ['UI designer', '#f472b6', 'a2'], ['CSS NC II technician', '#34d399', 'a3']];

export default function About() {
  return (
    <section className="band" id="about">
      <div className="wrap grid items-center gap-[clamp(28px,5vw,80px)] md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <div className="rv aboutpic">
          <div className="frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="photo-duo.webp" alt="Duotone portrait of Gab" loading="lazy" width="576" height="576" />
          </div>
          {chips.map(([t, c, cls]) => (
            <span key={t} className={`badge ${cls}`}><i className="dot" style={{ background: c }} /><span>{t}</span></span>
          ))}
        </div>
        <div className="rv" style={{ ['--d' as string]: '.12s' }}>
          <span className="tag">About me</span>
          <h2>Hi, I&apos;m Gab.</h2>
          <p className="mt-5 text-[clamp(18px,1.8vw,21px)] text-[var(--ink)]">I build for the screen and the machine behind it: a web developer and designer from the Philippines, TESDA-certified in Computer Systems Servicing.</p>
          <p className="text-[var(--mut)]">That mix means I can take a project from a rough idea to a finished, working product: sketching the layout, designing the look, writing the code, and making sure the computers and network it runs on are set up properly. Clients deal with one person who understands the whole picture.</p>
          <p className="text-[var(--mut)]">I care about websites that load fast on any phone, interfaces people understand without instructions, and hardware built neatly enough to be easy to fix later. When something breaks, I like finding out why.</p>
          <dl className="my-6 grid gap-x-6 gap-y-3 border-y border-[var(--line)] py-4 sm:grid-cols-2">
            {quick.map(([t, d]) => <div key={t}><dt className="text-[13px] text-[var(--mut)]">{t}</dt><dd className="font-semibold">{d}</dd></div>)}
          </dl>
          <h3 className="mb-3 text-lg">How I work</h3>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {steps.map(s => (
              <div key={s.t} className="group rounded-2xl bg-[var(--pale)] p-4 transition hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(13,18,32,.15)]">
                <svg viewBox="0 0 30 30" className="mb-2 size-[30px] text-[var(--cobt)] transition group-hover:scale-110" aria-hidden="true">{s.i}</svg>
                <h3 className="text-base">{s.t}</h3>
                <p className="mt-1 text-[13.5px] leading-snug text-[var(--mut)]">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3"><a className="btn fill" href="#contact">Get my resume</a><a className="btn" href="#work">See projects</a></div>
        </div>
      </div>
    </section>
  );
}
