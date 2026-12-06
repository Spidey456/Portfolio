import { useState } from 'react';
import { ArrowUpRight, Plus } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';

const GITHUB_URL = 'https://github.com/Spidey456';

// Tile shapes for the bento grid, chosen with `tile` in projects.js. The cover follows the
// tile: wide tiles span two columns; tall tiles span two rows on large screens and let the
// cover fill the extra height (cropped around the project's `coverPosition`).
const TILES = {
  wide: { tile: 'md:col-span-2', image: 'aspect-video' },
  tall: {
    tile: 'lg:row-span-2',
    image: 'aspect-[5/4] md:aspect-video lg:aspect-auto lg:min-h-0 lg:flex-1',
  },
  regular: { tile: '', image: 'aspect-video' },
};

// Glass tile. Hover and keyboard focus brighten the glass.
const tileClass =
  'group glass relative flex flex-col rounded-[1.75rem] transition-[background-color,border-color] duration-300 hover:[--glass-fill:rgb(218_241_222/0.1)] hover:[--glass-stroke:rgb(218_241_222/0.3)] has-[:focus-visible]:[--glass-stroke:rgb(218_241_222/0.3)]';

// The tile's button or link stretches over the whole tile (its ::after), so the tile is one
// big target while the name stays a real heading.
const stretchedTarget =
  'after:absolute after:inset-0 after:rounded-[1.75rem] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-mint';

const ProjectTile = ({ project, onOpen }) => {
  const cover = project.media[0];
  const shape = TILES[project.tile] ?? TILES.regular;

  return (
    <li data-project={project.id} className={`${tileClass} p-2.5 ${shape.tile}`}>
      <div className={`overflow-hidden rounded-[1.125rem] bg-[#010a09] ${shape.image}`}>
        <img
          src={cover.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
        />
      </div>

      <div className="flex items-center justify-between gap-4 px-3 pt-3.5 pb-2">
        <h3
          className={`leading-snug font-semibold tracking-tight text-mist ${
            project.tile === 'wide' ? 'text-xl lg:text-2xl' : 'text-xl'
          }`}
        >
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className={`cursor-pointer text-left ${stretchedTarget}`}
          >
            {project.title}
          </button>
        </h3>

        <span
          aria-hidden="true"
          className="grid size-9 shrink-0 place-items-center rounded-full border border-mint/15 bg-mint/6 text-mint transition-colors duration-300 group-hover:border-transparent group-hover:bg-mint group-hover:text-pine group-has-[:focus-visible]:border-transparent group-has-[:focus-visible]:bg-mint group-has-[:focus-visible]:text-pine"
        >
          <Plus size={18} strokeWidth={2.25} />
        </span>
      </div>
    </li>
  );
};

const GitHubTile = () => (
  <li data-tile="github" className={`${tileClass} justify-between gap-10 p-6 md:col-span-2 lg:col-span-1`}>
    <span
      aria-hidden="true"
      className="grid size-12 place-items-center rounded-2xl border border-mint/15 bg-mint/6 text-mist"
    >
      <FaGithub size={26} />
    </span>

    <div>
      <h3 className="text-xl leading-snug font-semibold tracking-tight text-mist">
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className={stretchedTarget}>
          More on GitHub
        </a>
      </h3>
      <p className="mt-2 max-w-[34ch] text-[0.9375rem] leading-relaxed text-fog">
        Code for these projects and my other repositories.
      </p>
      <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-mint underline decoration-mint/35 underline-offset-4 transition-colors duration-300 group-hover:decoration-mint">
        github.com/Spidey456
        <ArrowUpRight size={16} aria-hidden="true" />
      </p>
    </div>
  </li>
);

const Projects = () => {
  const [openProject, setOpenProject] = useState(null);

  return (
    <section id="projects" className="scroll-mt-6 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="section-title">Projects</h2>

        <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectTile key={project.id} project={project} onOpen={() => setOpenProject(project)} />
          ))}
          <GitHubTile />
        </ul>
      </div>

      {openProject && (
        <ProjectModal key={openProject.id} project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </section>
  );
};

export default Projects;
