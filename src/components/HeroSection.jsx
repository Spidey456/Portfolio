import { Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import hero from '../assets/hero.webp';

const PROFILES = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/luis-saravia-645700233/', icon: FaLinkedinIn },
  { label: 'GitHub', href: 'https://github.com/Spidey456/', icon: FaGithub },
];

// The name stands on the glass pane, the foot of its letters on the pane's top edge
// (sizes: .hero, .hero-name and .hero-pane in index.css).
const HeroSection = () => {
  return (
    <section className="hero px-4 pt-12 pb-20 sm:px-6 sm:pt-16 lg:pt-20 lg:pb-28">
      <div className="mx-auto max-w-7xl">
        <h1 className="hero-name motion-safe:animate-name-in">
          Luis Saravia
        </h1>

        <div className="hero-pane glass-smoke relative rounded-[2rem] [--smoke-fill:rgb(3_24_20/0.4)] motion-safe:animate-pane-in">
          <div className="grid gap-7 p-3 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] md:items-center md:gap-8">
            <div className="px-3 pt-5 sm:px-5 md:py-8 lg:px-9">
              <p className="text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] text-mist font-stretch-112.5% lg:text-[2.75rem]">
                Software Developer
              </p>
              <p className="mt-3 max-w-[36ch] text-lg leading-relaxed text-fog lg:text-xl">
                I build web and mobile apps with React, React Native and Node.js.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`${import.meta.env.BASE_URL}Luis_Saravia.pdf`}
                  download="Luis_Saravia.pdf"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-mint py-3 pr-6 pl-5 font-semibold text-pine transition-colors hover:bg-white sm:w-auto"
                >
                  <Download size={20} aria-hidden="true" />
                  Download resume
                </a>
                {PROFILES.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid size-12 place-items-center rounded-full bg-mint/8 text-mist ring-1 ring-mint/15 transition-colors hover:bg-mint hover:text-pine"
                  >
                    <Icon size={20} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <img
              src={hero}
              alt="Luis Saravia"
              width="1000"
              height="1000"
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-[1.25rem] bg-leaf object-cover object-[50%_80%] md:aspect-[3/2] md:object-[50%_60%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
