import React from 'react';
import proj1 from '../assets/proj1.png';
import proj2 from '../assets/proj2.png';
import proj3 from '../assets/proj3.png';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      image: proj1,
      title: 'E-Commerce Platform',
      description: 'Modern e-commerce solution',
      technologies: ['React', 'Node.js', 'MongoDB'],
      repository: 'https://github.com/username/ecommerce-platform',
      demo: 'https://ecommerce-demo.vercel.app',
    },
    {
      id: 2,
      image: proj2,
      title: 'Resume Analyzer',
      description: 'AI-powered resume analysis tool',
      technologies: ['Python', 'OpenAI', 'Streamlit'],
      repository: 'https://github.com/username/ecommerce-platform',
      demo: 'https://resume-analyzer.vercel.app',
    },
    {
      id: 3,
      image: proj3,
      title: 'Internal Business System',
      description: 'Management platform for internal operations',
      technologies: ['React', 'Node.js', 'MySQL'],
      repository: 'https://github.com/username/internal-business-system'
    },
  ];

  return (
    <section className="py-30" id="projects">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Section Title */}
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            Projects.
          </h2>
          <div className="w-28 h-1 bg-primary mx-auto mt-2 rounded-2xl"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <div
              key={project.id}
              className="
                bg-gray-900 rounded-lg overflow-hidden
                shadow-sm hover:shadow-lg hover:scale-105
                transition-all duration-300
              "
            >
              <img
                src={project.image}
                alt={project.title}
                className="
                  w-full h-44 object-cover
                  hover:opacity-90 transition-opacity duration-300
                "
              />

              <div className="p-4">
                <h3 className="text-lg font-semibold text-white">
                  {project.title}
                </h3>

                <p className="text-gray-400 text-sm mt-1">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="
                        text-xs px-2 py-1
                        bg-gray-700 text-gray-300 rounded
                        hover:bg-primary hover:text-white
                        transition-colors duration-300
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Optional Icons */}
                {(project.repository || project.demo) && (
                  <div className="mt-5 flex justify-end gap-4">
                    {project.repository && (
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="GitHub Repository"
                        className="hover:scale-110 transition-transform duration-300"
                      >
                        <FaGithub
                          size={25}
                          className="text-[#09663f] hover:text-white"
                        />
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Live Demo"
                        className="hover:scale-110 transition-transform duration-300"
                      >
                        <FaExternalLinkAlt
                          size={23}
                          className="text-[#09663f] hover:text-white"
                        />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;