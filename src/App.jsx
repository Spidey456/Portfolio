import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import Skills from './components/Experience';
import Projects from './components/ProjectsSection';
import Contact from './components/ContactSection';
import Footer from './components/Footer';
import Certificates from './components/Certificates';
import Education from './components/Education';

const App = () => {
  return (
    <div id="top" className="relative isolate min-h-screen overflow-x-clip text-fog">
      {/* The light behind every glass panel (see .page-light in index.css) */}
      <div aria-hidden="true" className="page-light" />

      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <HeroSection />
        {/* <Education /> */}
        {/* <Certificates /> */}
        <AboutSection />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;
