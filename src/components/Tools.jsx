import {
  SiExpress,
  SiFigma,
  SiJavascript,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { GrMysql } from 'react-icons/gr';

// The tools of the projects, one list per row. The rows slide past each other with the scroll
// ("Tools" in index.css).
const ROWS = [
  [
    { name: 'React', icon: SiReact },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'Node.js', icon: SiNodedotjs },
    { name: 'JavaScript', icon: SiJavascript },
  ],
  [
    { name: 'React Native', icon: SiReact },
    { name: 'Figma', icon: SiFigma },
    { name: 'MongoDB', icon: SiMongodb },
    { name: 'Next.js', icon: SiNextdotjs },
  ],
  [
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'MySQL', icon: GrMysql },
    { name: 'Python', icon: SiPython },
    { name: 'Express', icon: SiExpress },
  ],
];

const Tools = () => (
  <section aria-label="Tools I use" className="tools">
    {ROWS.map((row, i) => (
      <ul key={i} className="tools-row">
        {row.map(({ name, icon: Icon }) => (
          <li key={name} className="tool">
            <Icon aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    ))}
  </section>
);

export default Tools;
