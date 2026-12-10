const rays = Array.from({ length: 24 }, (_, i) => {
  const a = (i * Math.PI) / 12, p = (t: number) => `${(60 + 56 * Math.cos(t)).toFixed(1)} ${(60 + 56 * Math.sin(t)).toFixed(1)}`;
  return <path key={i} d={`M60 60L${p(a - 0.12)}L${p(a + 0.12)}z`} fill={i % 2 ? '#22d3ee' : '#a5f3fc'} />;
});

const certs = [
  { badge: '4.0', kind: 'Certificate of Participation · Webinar', title: 'Electronic Process Optimization in Industry 4.0', text: 'Took part in a webinar on electronic process optimization in Industry 4.0.', by: 'Technological University of the Philippines, Integrated Research and Training Center', date: 'January 11, 2022 (via Zoom)', file: 'certs/tup-irtc-industry-4-0-2022.pdf' },
  { badge: 'ICpEP', kind: 'Certificate of Participation · Training', title: 'ICpEP4A.SE Leadership Training and Team Building 2022', text: 'Leadership and team-building training with the theme "The Quest for One ICpEP towards Professionalism and Collaboration in the Now Normal".', by: 'Institute of Computer Engineers of the Philippines, Region 4A', date: 'October 1, 2022, Colegio de San Juan de Letran Calamba', file: 'certs/icpep-r4a-leadership-2022.pdf' },
];

export default function Training() {
  return (
    <section className="band bg-[var(--pale)]" id="training">
      <div className="wrap">
        <div className="sec-h rv"><span className="tag">Training</span><h2>Certification and training</h2><p>Nationally recognised skills, backed by hands-on assessment.</p></div>
        <div className="relative mx-auto max-w-[860px] pl-9 before:absolute before:bottom-2 before:left-[10px] before:top-2 before:w-0.5 before:bg-gradient-to-b before:from-cyan before:to-[var(--line)] sm:pl-11 sm:before:left-[14px]">
          {[0, 1, 2, 3].map(n => (
            <div key={n} className="rv relative mb-6 before:absolute before:-left-[33px] before:top-7 before:size-[18px] before:rounded-full before:bg-night before:shadow-[0_0_0_5px_var(--pale),0_0_0_7px_#22d3ee] sm:before:-left-[38px]" style={{ ['--d' as string]: `${n * 0.12}s` }}>
              {n === 0 ? (
                <div className="grid items-center gap-6 rounded-2xl border-2 border-night bg-[var(--card)] p-[clamp(20px,3vw,32px)] shadow-[0_20px_40px_rgba(13,18,32,.08)] sm:grid-cols-[auto_minmax(0,1fr)]">
                  <svg className="size-20 sm:size-[104px]" viewBox="0 0 120 120" aria-hidden="true"><g>{rays}</g><circle cx="60" cy="60" r="42" fill="#1a2238" /><circle cx="60" cy="60" r="34" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 4" /><text x="60" y="58" textAnchor="middle" fontWeight="700" fontSize="22" fill="#fff" className="font-display">NC II</text><text x="60" y="76" textAnchor="middle" fontSize="10" fill="#a5f3fc">CSS</text></svg>
                  <div>
                    <span className="tag !mb-0">National Certificate II · TESDA</span>
                    <h3 className="mb-2 mt-1 text-[clamp(20px,2.4vw,26px)]">Computer Systems Servicing</h3>
                    <p className="m-0 text-[var(--mut)]">Assembling and installing computer systems, configuring operating systems and networks, setting up servers, and diagnosing and repairing hardware and network faults.</p>
                    <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                      {['Issued', 'Certificate no.'].map(t => <div key={t}><dt className="inline text-[var(--mut)]">{t}</dt><dd className="ml-1.5 inline-block w-24 border-b border-dashed border-[var(--mut)]">&nbsp;</dd></div>)}
                    </dl>
                  </div>
                </div>
              ) : n < 3 ? (() => { const c = certs[n - 1]; return (
                <div className="grid items-center gap-5 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-[clamp(20px,3vw,32px)] sm:grid-cols-[auto_minmax(0,1fr)]">
                  <div className="grid size-16 place-items-center rounded-2xl bg-night font-display text-sm font-bold text-cyan sm:size-20" aria-hidden="true">{c.badge}</div>
                  <div>
                    <span className="tag !mb-0">{c.kind}</span>
                    <h3 className="mb-2 mt-1 text-[clamp(19px,2.2vw,24px)]">{c.title}</h3>
                    <p className="m-0 text-[var(--mut)]">{c.text}</p>
                    <dl className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                      <div><dt className="inline text-[var(--mut)]">Issued by</dt><dd className="ml-1.5 inline font-semibold">{c.by}</dd></div>
                      <div><dt className="inline text-[var(--mut)]">Date</dt><dd className="ml-1.5 inline font-semibold">{c.date}</dd></div>
                    </dl>
                    <a className="btn mt-4 !min-h-11 !text-sm" href={c.file} target="_blank" rel="noreferrer">View certificate (PDF)</a>
                  </div>
                </div>); })() : (
                <div className="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-[clamp(20px,3vw,32px)]">
                  <span className="tag !mb-0">Web development and design</span>
                  <h3 className="mb-2 mt-1 text-[clamp(20px,2.4vw,26px)]">Project-based training</h3>
                  <p className="m-0 text-[var(--mut)]">Front-end development with React, Next.js and Tailwind CSS, back ends in Python and PHP, and UI design in Figma, learned by building real projects.</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
