import { useRef } from 'react';
import { GraduationCap } from 'lucide-react';
import { useScrub } from '../useScrub';

const TEXT =
  'A creative professional with experience in web and mobile development. I adapt easily to new environments and am committed to continuous learning.';

const WORDS = TEXT.split(' ');

const DEGREES = [
  { title: 'Postgraduate degree in Organizational Leadership', detail: 'Keiser University, 2026' },
  {
    title: "Bachelor's degree in Software Engineering",
    detail: 'Keiser University, 2025. Focus on software engineering and clear architecture.',
  },
];

// A glass card in front of the photo. The screen holds still while its text lights up, word by
// word ("About" in index.css).
const AboutSection = () => {
  const track = useRef(null);
  useScrub(track, 'pin');

  return (
    <section ref={track} id="about" className="about" aria-labelledby="about-title">
      <div className="about-stick wrap">
        <div className="about-card glass">
          <h2 id="about-title" className="metal about-title">
            About me
          </h2>

          <p className="about-text text-pretty" style={{ '--n': WORDS.length }}>
            {WORDS.map((word, i) => (
              <span key={i} className="word scrub" style={{ '--i': i }}>
                {word}{' '}
              </span>
            ))}
          </p>

          <div className="about-school">
            <span className="tile" aria-hidden="true">
              <GraduationCap size={34} strokeWidth={1.6} />
            </span>
            <ul aria-label="Education">
              {DEGREES.map(({ title, detail }) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
