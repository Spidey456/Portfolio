import { ArrowUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { GITHUB } from '../links';

// The dock at the bottom of the page: two metal knobs with a slot between them
const Footer = () => (
  <footer className="dock wrap">
    <span className="neck" aria-hidden="true" />
    <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="knob">
      <FaGithub size={20} aria-hidden="true" />
    </a>
    <p className="dock-slot" suppressHydrationWarning>© {new Date().getFullYear()} Luis Saravia</p>
    <a href="#top" aria-label="Back to top" className="knob">
      <ArrowUp size={20} aria-hidden="true" />
    </a>
  </footer>
);

export default Footer;
