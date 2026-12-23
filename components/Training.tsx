import Machine from './Machine';
import Sheet from './Sheet';

const certs = [
  { title: 'Electronic Process Optimization in Industry 4.0', kind: 'Certificate of Participation · Webinar', by: 'Technological University of the Philippines, Integrated Research and Training Center', date: 'January 11, 2022 (via Zoom)', file: '/certs/tup-irtc-industry-4-0-2022', w: 990, h: 765 },
  { title: 'ICpEP4A.SE Leadership Training and Team Building 2022', kind: 'Certificate of Participation · Training', by: 'Institute of Computer Engineers of the Philippines, Region 4A', date: 'October 1, 2022, Colegio de San Juan de Letran Calamba', file: '/certs/icpep-r4a-leadership-2022', w: 1100, h: 845 },
];

export default function Training() {
  return (
    <section className="band" id="training">
      <div className="wrap">
        <div className="wide-h"><h2>Certification and training</h2><p>Nationally recognised skills, backed by hands-on assessment.</p></div>
      </div>
      <Machine />
      <div className="wrap">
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
