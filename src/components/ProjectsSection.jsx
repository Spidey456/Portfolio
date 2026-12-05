import { useState } from 'react';
import { Plus } from 'lucide-react';
import { projects } from '../data/projects';
import ProjectModal from './ProjectModal';

// A card shows only the cover and the name; everything else lives in ProjectModal.
// The name's button stretches over the whole card (its ::after), so the cover opens the
// project too while the name stays a real heading.
const ProjectCard = ({ project, onOpen }) => {
  const cover = project.media[0];

  return (
    <li className="group relative w-full md:w-[calc(50%_-_1rem)] lg:w-[calc((100%_-_4rem)/3)]">
      <div className="aspect-video overflow-hidden rounded-xl border border-[#163832] bg-[#010a09] transition-colors duration-200 group-hover:border-[#12c155] group-has-[:focus-visible]:border-[#12c155]">
        <img
          src={cover.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
        />
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="text-xl leading-snug font-bold text-[#DAF1DE]">
          <button
            type="button"
            onClick={onOpen}
            aria-haspopup="dialog"
            className="cursor-pointer text-left after:absolute after:-inset-2 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-[#12c155]"
          >
            {project.title}
          </button>
        </h3>

        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-full border border-[#163832] text-[#8EB69B] transition-colors duration-200 group-hover:border-[#12c155] group-hover:bg-[#09663f] group-hover:text-white group-has-[:focus-visible]:border-[#12c155] group-has-[:focus-visible]:bg-[#09663f] group-has-[:focus-visible]:text-white"
        >
          <Plus size={18} strokeWidth={2.25} />
        </span>
      </div>
    </li>
  );
};

const Projects = () => {
  const [openProject, setOpenProject] = useState(null);

  return (
    <section className="py-30" id="projects">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Title */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold text-white md:text-5xl">Projects</h2>
          <div className="mx-auto mt-2 h-1 w-28 rounded-2xl bg-primary"></div>
        </div>

        <ul className="flex flex-wrap justify-center gap-x-8 gap-y-12">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={() => setOpenProject(project)} />
          ))}
        </ul>
      </div>

      {openProject && (
        <ProjectModal key={openProject.id} project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </section>
  );
};

export default Projects;
