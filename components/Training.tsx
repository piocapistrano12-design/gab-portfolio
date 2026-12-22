import { C } from '@/lib/colors';
import Sheet from './Sheet';
const rays = Array.from({ length: 24 }, (_, i) => {
  const a = (i * Math.PI) / 12, p = (t: number) => `${(60 + 56 * Math.cos(t)).toFixed(1)} ${(60 + 56 * Math.sin(t)).toFixed(1)}`;
  return <path key={i} d={`M60 60L${p(a - 0.12)}L${p(a + 0.12)}z`} fill={i % 2 ? C.cyan : '#a5f3fc'} />;
});

const certs = [
  { title: 'Electronic Process Optimization in Industry 4.0', kind: 'Certificate of Participation · Webinar', by: 'Technological University of the Philippines, Integrated Research and Training Center', date: 'January 11, 2022 (via Zoom)', file: 'certs/tup-irtc-industry-4-0-2022', w: 990, h: 765 },
  { title: 'ICpEP4A.SE Leadership Training and Team Building 2022', kind: 'Certificate of Participation · Training', by: 'Institute of Computer Engineers of the Philippines, Region 4A', date: 'October 1, 2022, Colegio de San Juan de Letran Calamba', file: 'certs/icpep-r4a-leadership-2022', w: 1100, h: 845 },
];

export default function Training() {
  return (
    <section className="band" id="training">
      <div className="wrap">
        <div className="wide-h"><h2>Certification and training</h2><p>Nationally recognised skills, backed by hands-on assessment.</p></div>
        <div className="nc rv">
          <svg className="nc-seal" viewBox="0 0 120 120" aria-hidden="true"><g className="nc-rays">{rays}</g><circle cx="60" cy="60" r="42" fill={C.night} /><circle cx="60" cy="60" r="34" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="3 4" /><text x="60" y="58" textAnchor="middle" fontWeight="700" fontSize="22" fill="#fff" className="font-display">NC II</text><text x="60" y="76" textAnchor="middle" fontSize="10" fill="#a5f3fc">CSS</text></svg>
          <div>
            <h3>Computer Systems Servicing</h3>
            <p className="meta">National Certificate II · TESDA</p>
            <p>Assembling and installing computer systems, configuring operating systems and networks, setting up servers, and diagnosing and repairing hardware and network faults.</p>
          </div>
        </div>
        <div className="sheets">
          {certs.map(c => <Sheet key={c.file} {...c} />)}
        </div>
        <div className="selft rv">
          <h3>Project-based training</h3>
          <p>Front-end development with React, Next.js and Tailwind CSS, back ends in Python and PHP, and UI design in Figma, learned by building real projects.</p>
        </div>
      </div>
    </section>
  );
}
