import { useState } from 'react';
import { Play } from 'lucide-react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { projects } from '../data/projects';
import ProjectGallery from './ProjectGallery';

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12c155]';
const insetFocusRing =
  'focus-visible:outline-2 focus-visible:-outline-offset-3 focus-visible:outline-[#12c155]';

const ProjectCard = ({ project, onOpen }) => {
  const [cover, ...screens] = project.media;
  const videoIndex = project.media.findIndex((item) => item.type === 'video');

  return (
    <article className="flex w-full flex-col overflow-hidden rounded-2xl border border-[#163832] bg-[#0B2B26] md:w-[calc(50%_-_1rem)] lg:w-[calc((100%_-_4rem)/3)]">
      {/* Cover: opens the gallery */}
      <button
        type="button"
        onClick={() => onOpen(0)}
        aria-label={`Open the ${project.title} gallery`}
        className={`group relative block aspect-video overflow-hidden ${insetFocusRing}`}
      >
        <img
          src={cover.src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
          style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
        />
        <span className="absolute inset-0 flex items-center justify-center bg-[#020c0c]/55 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
          <span className="rounded-lg bg-[#020c0c]/85 px-4 py-2 text-sm font-semibold text-[#DAF1DE] ring-1 ring-[#163832]">
            Open gallery
          </span>
        </span>
      </button>

      {/* Filmstrip with the rest of the screens */}
      {screens.length > 0 && (
        <ul
          aria-label={`${project.title} screens`}
          className="flex gap-2 border-y border-[#163832] bg-[#051F20] p-3"
        >
          {screens.map((item, i) => (
            <li key={item.src} className="min-w-0 flex-1">
              <button
                type="button"
                onClick={() => onOpen(i + 1)}
                aria-label={item.type === 'video' ? `Play video: ${item.alt}` : `View: ${item.alt}`}
                className={`group relative block h-14 w-full overflow-hidden rounded-md ${insetFocusRing}`}
              >
                <img
                  src={item.type === 'video' ? item.poster : item.src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                />
                {item.type === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="rounded-full bg-[#020c0c]/85 p-1.5 text-[#DAF1DE]">
                      <Play size={12} fill="currentColor" />
                    </span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-[#DAF1DE]">{project.title}</h3>

        <p className="mt-3 text-[0.9375rem] leading-relaxed text-gray-400">{project.description}</p>

        <ul aria-label="Technologies" className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-[#163832] bg-[#051F20] px-2.5 py-1 text-xs font-medium text-[#8EB69B]"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-3 pt-7">
          {videoIndex !== -1 && (
            <button
              type="button"
              onClick={() => onOpen(videoIndex, true)}
              className={`inline-flex items-center gap-2 rounded-lg bg-[#09663f] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#0b7a4b] ${focusRing}`}
            >
              <Play size={15} fill="currentColor" />
              Watch demo
            </button>
          )}

          {project.repository && (
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded text-sm font-semibold text-[#12c155] transition-colors hover:text-[#DAF1DE] ${focusRing}`}
            >
              <FaGithub size={18} />
              {project.repositoryLabel ?? 'Source code'}
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded text-sm font-semibold text-[#12c155] transition-colors hover:text-[#DAF1DE] ${focusRing}`}
            >
              <FaExternalLinkAlt size={14} />
              Live site
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  // { project, index, autoplay } while the gallery is open
  const [gallery, setGallery] = useState(null);

  return (
    <section className="py-30" id="projects">
      <div className="container mx-auto max-w-7xl px-4">
        {/* Section Title */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-extrabold text-white md:text-5xl">Projects</h2>
          <div className="mx-auto mt-2 h-1 w-28 rounded-2xl bg-primary"></div>
        </div>

        {/* Project cards */}
        <div className="flex flex-wrap justify-center gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={(index, autoplay = false) => setGallery({ project, index, autoplay })}
            />
          ))}
        </div>
      </div>

      {gallery && (
        <ProjectGallery
          key={gallery.project.id}
          project={gallery.project}
          startIndex={gallery.index}
          autoplay={gallery.autoplay}
          onClose={() => setGallery(null)}
        />
      )}
    </section>
  );
};

export default Projects;
