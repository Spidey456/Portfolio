import { useEffect, useRef, useState } from 'react';
import { Download, Mail, Menu } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { EMAIL, GITHUB, LINKEDIN, RESUME } from '../links';

const LINKS = [
  { name: 'Home', href: '#top' },
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const away = { target: '_blank', rel: 'noopener noreferrer' };

const SHORTCUTS = [
  { name: 'Download resume', icon: Download, href: RESUME, download: 'Luis_Saravia.pdf' },
  { name: 'LinkedIn', icon: FaLinkedinIn, href: LINKEDIN, ...away },
  { name: 'GitHub', icon: FaGithub, href: GITHUB, ...away },
  { name: 'Write me an email', icon: Mail, href: `mailto:${EMAIL}` },
];

// The section crossing the middle of the screen, so its link can show where you are
const useCurrentSection = () => {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const crossing = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => crossing.set(`#${entry.target.id}`, entry.isIntersecting));
        setCurrent(LINKS.find(({ href }) => crossing.get(href))?.href ?? null);
      },
      { rootMargin: '-45% 0px -54% 0px' },
    );
    LINKS.forEach(({ href }) => {
      const section = document.querySelector(href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return current;
};

// A floating bar. The links to the sections fit on every phone; the button opens a small menu
// (the browser's own popover: it closes with Escape or a click outside) with the links out.
const Header = () => {
  const current = useCurrentSection();
  const menu = useRef(null);

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 z-50 flex justify-center px-3">
      <a
        href="#main"
        className="btn btn-solid pointer-events-auto sr-only focus:not-sr-only focus:absolute focus:left-3 focus:z-10"
      >
        Skip to content
      </a>

      <nav aria-label="Main" className="site-nav slab pointer-events-auto">
        <button type="button" popoverTarget="shortcuts" aria-label="Resume and profiles" className="nav-link nav-menu">
          <Menu size={22} aria-hidden="true" />
        </button>

        {LINKS.map(({ name, href }) => (
          <a
            key={href}
            href={href}
            aria-current={current === href ? 'true' : undefined}
            className={`nav-link ${href === '#top' ? 'max-[379px]:hidden' : ''}`}
          >
            {name}
          </a>
        ))}
      </nav>

      <div ref={menu} id="shortcuts" popover="auto" className="shortcuts slab">
        <ul>
          {SHORTCUTS.map(({ name, icon: Icon, ...link }) => (
            <li key={name}>
              <a {...link} onClick={() => menu.current?.hidePopover()} className="shortcut">
                <Icon size={18} aria-hidden="true" />
                {name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
