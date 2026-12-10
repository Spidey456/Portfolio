import { ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { EMAIL, GITHUB, LINKEDIN } from '../links';
import { notched } from '../plate';
import Plate from './Plate';

const PROFILES = [
  { label: 'LinkedIn', href: LINKEDIN, icon: FaLinkedinIn },
  { label: 'GitHub', href: GITHUB, icon: FaGithub },
];

// The site has no server, so the form opens the visitor's email app with a new message to
// EMAIL, subject and text already filled in, ready to send.
const sendByEmail = (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const subject = encodeURIComponent(form.get('subject'));
  const body = encodeURIComponent(form.get('message'));
  window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
};

const Contact = () => (
  <section id="contact" className="contact wrap" aria-labelledby="contact-title">
    <div className="contact-card">
      <Plate shape={notched} />
      <div className="notch-label">
        <p className="slab spaced">Contact</p>
      </div>

      <div>
        <h2 id="contact-title" className="metal contact-title">
          Let&apos;s connect
        </h2>
        <p className="mt-6 max-w-[34ch] text-xl leading-snug text-pretty lg:text-2xl">
          I&apos;m always interested in hearing about new opportunities and projects.
        </p>
        <ul className="mt-7 flex flex-wrap gap-3">
          {PROFILES.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                <Icon size={18} aria-hidden="true" />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={sendByEmail} aria-label="Write to Luis">
        <label htmlFor="subject" className="block font-semibold">
          Subject
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          autoComplete="off"
          enterKeyHint="next"
          placeholder="Project idea"
          className="field"
        />

        <label htmlFor="message" className="mt-5 block font-semibold">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          placeholder="Tell me about it..."
          className="field min-h-32 resize-y"
        />

        <button type="submit" aria-describedby="send-note" className="btn btn-solid mt-5 w-full py-3.5">
          Send by email
        </button>
        <p id="send-note" className="mt-3 text-center text-sm text-ash">
          Opens your email app with your message ready to send.
        </p>
      </form>
    </div>

    <a href={`mailto:${EMAIL}`} className="long-link slab">
      <span className="spaced">{EMAIL}</span>
      <ArrowRight className="size-6 shrink-0" aria-hidden="true" />
    </a>
  </section>
);

export default Contact;
