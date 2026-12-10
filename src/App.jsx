import { useRef, useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import Tools from './components/Tools';
import Projects from './components/ProjectsSection';
import ProjectModal from './components/ProjectModal';
import Contact from './components/ContactSection';
import Footer from './components/Footer';
import portrait from './assets/portrait.webp';
import { projects } from './data/projects';
import { useScrub } from './useScrub';

const App = () => {
  const stage = useRef(null);
  // `opening` counts up on every opening, so a project can open again while its window closes
  const [open, setOpen] = useState(null);
  useScrub(stage, 'pin');

  const openProject = (id) => setOpen((last) => ({ id, opening: (last?.opening ?? 0) + 1 }));
  const closeProject = (opening) => setOpen((current) => (current?.opening === opening ? null : current));

  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <div className="backdrop" aria-hidden="true" />
      <Header />

      <main id="main" tabIndex={-1} className="outline-none">
        {/* The photo stands still on the screen while the first two sections pass: their plates
            behind it, their text and buttons in front ("Stage" in index.css) */}
        <div ref={stage} className="stage">
          <div className="portrait">
            <div className="portrait-screen">
              <img
                src={portrait}
                alt="Luis Saravia, software developer, arms crossed"
                width="1016"
                height="1500"
                fetchPriority="high"
                className="portrait-figure scrub"
              />
            </div>
          </div>
          <HeroSection onOpenProject={openProject} />
          <AboutSection />
        </div>

        <Tools />
        <Projects onOpenProject={openProject} />
        <Contact />
      </main>
      <Footer />

      {open && (
        <ProjectModal
          key={open.id}
          project={projects.find(({ id }) => id === open.id)}
          opening={open.opening}
          onClose={() => closeProject(open.opening)}
        />
      )}
    </div>
  );
};

export default App;
