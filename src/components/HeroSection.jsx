import { ArrowRight, GraduationCap } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SiFigma, SiJavascript, SiNextdotjs, SiNodedotjs, SiReact, SiTailwindcss, SiTypescript } from 'react-icons/si';
import { projects } from '../data/projects';
import { GITHUB, RESUME } from '../links';
import { notched } from '../plate';
import Plate from './Plate';

const TOOLS = [
  { name: 'React', icon: SiReact },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Next.js', icon: SiNextdotjs },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Figma', icon: SiFigma },
];

// The first screen (see "Stage" in index.css): a card with the name, and around the photo the tools,
// the projects and the two main buttons.
const HeroSection = ({ onOpenProject }) => (
  <section id="top" className="hero wrap" aria-label="Luis Saravia, software developer">
    <div className="hero-card">
      <Plate shape={notched} />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-id">
        <span className="hero-ring" aria-hidden="true">
          <span className="metal">LS</span>
        </span>
        <p className="hero-school">
          <GraduationCap size={30} strokeWidth={1.5} aria-hidden="true" />
          Software Engineering
          <span>Keiser University, 2025</span>
        </p>
      </div>

      <div className="hero-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="hero-name">
        <h1 className="metal">
          <span>Luis</span> <span>Saravia</span>
        </h1>
        <p className="hero-role">Software developer</p>
        <p className="hero-tag">I build web and mobile apps with React, React Native and Node.js.</p>
      </div>
    </div>

    <div className="hero-deck scrub">
      <ul className="rail slab" aria-label="Tools I use">
        {TOOLS.map(({ name, icon: Icon }) => (
          <li key={name} data-tip={name} className="tip">
            <Icon size={24} aria-hidden="true" />
            <span className="sr-only">{name}</span>
          </li>
        ))}
      </ul>

      <div className="cluster">
        <ul className="pad glass" aria-label="Open a project">
          {projects.map(({ id, title, icon: Icon }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => onOpenProject(id)}
                aria-label={title}
                aria-haspopup="dialog"
                data-tip={title}
                className="key tip"
              >
                <Icon size={24} aria-hidden="true" />
              </button>
            </li>
          ))}
          <li className="pad-wide">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="More on GitHub"
              data-tip="More on GitHub"
              className="key key-on tip"
            >
              <FaGithub size={24} aria-hidden="true" />
            </a>
          </li>
        </ul>

        <div className="cta">
          <a href={RESUME} download="Luis_Saravia.pdf" className="pill glass">
            Download resume
          </a>
          <a href="#projects" className="pill glass">
            View my work
            <ArrowRight size={22} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default HeroSection;
