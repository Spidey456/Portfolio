import { useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/projects';
import { GITHUB } from '../links';
import { stepped } from '../plate';
import { useScrub } from '../useScrub';
import Plate from './Plate';

// The icon's corner and the button's, in rem: the same sizes as in "Projects" in index.css
const SHAPES = [false, true].map((flip) => stepped({ icon: 6, button: [15.25, 4.75], flip }));

// The screens stack, so the browser takes a covered one for visible. When the keyboard reaches a
// project, this scrolls to the stretch of the page where its screen is on top.
const showPanel = (event) => {
  const button = event.currentTarget;
  const panel = button.closest('.panel');
  if (!button.matches(':focus-visible') || getComputedStyle(panel).position !== 'sticky') return;

  const panels = [...panel.parentElement.children];
  const hold = parseFloat(getComputedStyle(panels.at(-1)).marginTop);
  const list = panel.parentElement.getBoundingClientRect().top + window.scrollY;
  const top = list + panels.indexOf(panel) * (panel.offsetHeight + hold);
  if (window.scrollY < top - 1 || window.scrollY > top + hold) window.scrollTo({ top, behavior: 'instant' });
};

// A whole screen per project (see "Projects" in index.css). Every other one is mirrored.
const ProjectPanel = ({ project, index, onOpen }) => {
  const flip = index % 2 === 1;
  const Icon = project.icon;

  return (
    <li className="panel" style={{ '--k': index }} data-project={project.id}>
      <article className={`panel-in wrap scrub group ${flip ? 'panel-flip' : ''}`}>
        <Plate shape={SHAPES[Number(flip)]} />

        <span className="panel-icon tile" aria-hidden="true">
          <Icon size={38} strokeWidth={1.5} />
        </span>

        <h3 className="panel-title text-balance wrap-anywhere">
          {/* Stretched over the whole screen, and above what moves in it (z-10): anything that
              came on top would swallow the click */}
          <button
            type="button"
            onClick={onOpen}
            onFocus={showPanel}
            aria-haspopup="dialog"
            className="metal cursor-pointer text-left after:absolute after:inset-0 after:z-10 focus-visible:shadow-none focus-visible:outline-none focus-visible:after:rounded-[2.5rem] focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-bone"
          >
            {project.title}
          </button>
        </h3>

        <div className="panel-shot">
          <img
            src={project.media[0].src}
            alt={`${project.title}: ${project.media[0].alt}`}
            width="1600"
            height="900"
            loading="lazy"
            decoding="async"
            className="card-photo aspect-video w-full object-cover"
            style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
          />
        </div>

        <div className="panel-text">
          {project.summary && <p className="panel-summary text-pretty">{project.summary}</p>}
          <p className="mt-3 leading-snug text-ash wrap-anywhere">{project.technologies.join(', ')}</p>
        </div>

        <span aria-hidden="true" className="panel-button pill slab">
          View project
          <ArrowRight size={20} />
        </span>
      </article>
    </li>
  );
};

const Projects = ({ onOpenProject }) => {
  const list = useRef(null);
  useScrub(list, 'pin');

  return (
    <section id="projects" className="projects">
      <div className="reel-title">
        <h2 className="metal">Projects</h2>
      </div>

      <ul ref={list} className="panels" style={{ '--n': projects.length }}>
        {projects.map((project, index) => (
          <ProjectPanel key={project.id} project={project} index={index} onOpen={() => onOpenProject(project.id)} />
        ))}
      </ul>

      <div className="wrap">
        <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="long-link slab">
          <FaGithub className="size-6 shrink-0" aria-hidden="true" />
          <span className="spaced">More on GitHub</span>
          <ArrowUpRight className="size-6 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default Projects;
