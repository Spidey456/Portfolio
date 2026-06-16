import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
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
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: false,
      offset: 100,
    });
  }, []);

  return (
    <div className="bg-[#020c0c] min-h-screen">
      <Header />
      <HeroSection />
      {/* <Education /> */}
      {/* <Certificates /> */}
      <AboutSection />
      <Skills />
      <Projects />
      <Contact /> 
      <Footer />
    </div>
  );
};

export default App;