import { Atom, Briefcase, GraduationCap, Layers, Layout, Terminal } from 'lucide-react';

const SKILLS = [
  { name: 'HTML & CSS', level: 95, icon: Layout },
  { name: 'React', level: 98, icon: Atom },
  { name: 'JavaScript', level: 98, icon: Terminal },
  { name: 'Figma', level: 91, icon: Layers },
];

const EXPERIENCE = [
  {
    kind: 'Education',
    title: "Bachelor's degree in Software Engineering",
    detail: 'Keiser University, May 2025',
    icon: GraduationCap,
  },
  {
    kind: 'Experience',
    title: 'Building web and mobile apps',
    detail: 'Node.js and React',
    icon: Briefcase,
  },
];

const iconChip = 'grid shrink-0 place-items-center bg-mint/8 text-mist ring-1 ring-mint/12';

// One glass sheet, divided in two: skills on one side, education and experience on the other
const Skills = () => {
  return (
    <section id="skills" className="scroll-mt-6 px-4 py-20 sm:px-6 lg:py-28">
      <div className="glass-smoke mx-auto grid max-w-7xl rounded-[2rem] md:grid-cols-2">
        <div className="p-7 sm:p-10 lg:p-14">
          <h2 className="section-title">Technical skills</h2>

          <ul className="mt-10 space-y-7">
            {SKILLS.map(({ name, level, icon: Icon }) => (
              <li key={name}>
                <div className="flex items-center justify-between gap-4">
                  <span className="flex items-center gap-3 text-[1.0625rem] font-medium text-mist">
                    <span className={`${iconChip} size-10 rounded-xl`}>
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    {name}
                  </span>
                  <span className="text-fog tabular-nums">{level}%</span>
                </div>
                <div aria-hidden="true" className="mt-3 h-1.5 rounded-full bg-mint/10">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-leaf to-mint shadow-[0_0_14px_rgb(18_193_85/0.45)]"
                    style={{ width: `${level}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-mint/10 p-7 sm:p-10 md:border-t-0 md:border-l lg:p-14">
          <h2 className="section-title">Experience</h2>

          <ul className="mt-10 space-y-4">
            {EXPERIENCE.map(({ kind, title, detail, icon: Icon }) => (
              <li key={kind} className="flex gap-4 rounded-[1.25rem] bg-mint/5 p-5 ring-1 ring-mint/10 sm:p-6">
                <span className={`${iconChip} size-11 rounded-full`}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm text-fog">{kind}</p>
                  <h3 className="mt-1 text-lg leading-snug font-semibold text-mist">{title}</h3>
                  <p className="mt-1 text-fog">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
