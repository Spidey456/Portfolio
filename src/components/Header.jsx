import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  // { name: 'Education', href: '#education' },
  // { name: 'Certificates', href: '#certificates' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  // { name: 'Testimonials', href: '#testimonials' },
];

const SECTION_IDS = ['about', 'skills', 'projects', 'contact'];

// The section crossing the middle of the screen, so its link can show where you are
const useCurrentSection = () => {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const crossing = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => crossing.set(entry.target.id, entry.isIntersecting));
        setCurrent(SECTION_IDS.find((id) => crossing.get(id)) ?? null);
      },
      { rootMargin: '-45% 0px -54% 0px' }
    );
    SECTION_IDS.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  return current;
};

const Wordmark = () => (
  <a
    href="#top"
    aria-label="Luis Saravia, back to top"
    className="rounded-full text-xl font-extrabold tracking-[-0.02em] text-mist font-stretch-125%"
  >
    SARAVIA<span className="text-leaf">.</span>
  </a>
);

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const current = useCurrentSection();

  // While the phone menu is open: Escape closes it (focus back on the button), and so do a
  // tap outside it and the screen growing wide enough for the full navigation.
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointerDown = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenuOpen(false);
    };
    const wide = window.matchMedia('(width >= 48rem)');
    const onWide = () => wide.matches && setMenuOpen(false);

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
      wide.removeEventListener('change', onWide);
    };
  }, [menuOpen]);

  const isCurrent = (href) => (current === href.slice(1) ? 'true' : undefined);
  const closeMenu = () => setMenuOpen(false);

  return (
    // The header is as wide as the page but only the pill takes clicks, so the strip
    // around it never blocks the content scrolling underneath.
    <header ref={headerRef} className="pointer-events-none sticky top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
      <a
        href="#main"
        className="pointer-events-auto absolute top-3 left-1/2 z-10 -translate-x-1/2 -translate-y-24 rounded-full bg-mint px-5 py-3 text-sm font-semibold whitespace-nowrap text-pine focus-visible:translate-y-0 sm:top-4"
      >
        Skip to content
      </a>

      <nav
        aria-label="Main"
        className="glass-smoke pointer-events-auto mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full pr-2 pl-5 sm:pl-6"
      >
        <Wordmark />

        <div className="hidden items-center gap-1 md:flex">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isCurrent(link.href)}
                  className="rounded-full px-4 py-2 text-[0.9375rem] font-medium text-fog transition-colors hover:text-mist aria-[current]:bg-mint/10 aria-[current]:text-mist"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            aria-current={isCurrent('#contact')}
            className="ml-2 rounded-full bg-mint px-5 py-2.5 text-[0.9375rem] font-semibold text-pine transition-colors hover:bg-white"
          >
            Contact me
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-10 cursor-pointer place-items-center rounded-full text-mist transition-colors hover:bg-mint/10 md:hidden"
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          <span className="sr-only">Menu</span>
        </button>
      </nav>

      {/* Phone menu: a glass sheet that drops from the pill */}
      <div
        id="site-menu"
        hidden={!menuOpen}
        className="glass-smoke pointer-events-auto mx-auto mt-2 max-w-7xl origin-top rounded-[1.75rem] p-2 motion-safe:animate-menu-in md:hidden"
      >
        <ul>
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMenu}
                aria-current={isCurrent(link.href)}
                className="block rounded-[1.25rem] px-4 py-3.5 text-lg font-medium text-mist transition-colors hover:bg-mint/8 aria-[current]:bg-mint/10"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          onClick={closeMenu}
          className="mt-2 block rounded-[1.25rem] bg-mint px-4 py-3.5 text-center text-lg font-semibold text-pine"
        >
          Contact me
        </a>
      </div>
    </header>
  );
};

export default Header;
