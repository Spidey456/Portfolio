import { FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';

const EMAIL = 'Saravia.alberto17@gmail.com';

const CHANNELS = [
  { title: 'Email', value: EMAIL, href: `mailto:${EMAIL}`, icon: FaEnvelope },
  // { title: 'Phone', value: '+505 8492 1592', href: 'tel:+50584921592', icon: FaPhone },
  {
    title: 'LinkedIn',
    value: 'linkedin.com/in/Luis_Saravia',
    href: 'https://www.linkedin.com/in/luis-saravia-645700233/',
    icon: FaLinkedinIn,
    external: true,
  },
  // { title: 'Location', value: 'Managua, Nicaragua', href: null, icon: FaMapMarkerAlt },
  { title: 'GitHub', value: 'github.com/Spidey456', href: 'https://github.com/Spidey456', icon: FaGithub, external: true },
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

const fieldClass =
  'mt-2 block w-full rounded-xl border-0 bg-pine/55 px-4 py-3 text-mist ring-1 ring-mint/15 transition-shadow placeholder:text-fog/50 focus:ring-2 focus:ring-mint focus:outline-none';

const Contact = () => {
  return (
    <section id="contact" className="scroll-mt-6 px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <h2 className="section-title">Let's connect.</h2>

        <div className="glass-smoke mt-10 grid gap-3 rounded-[2rem] p-3 md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="p-4 sm:p-7 lg:p-9">
            <p className="max-w-[44ch] text-lg leading-relaxed text-fog">
              I'm always interested in hearing about new opportunities and projects. Feel free to
              reach out to me through any of these channels.
            </p>

            <ul className="mt-8 space-y-1">
              {CHANNELS.map(({ title, value, href, icon: Icon, external }) => (
                <li key={title}>
                  <a
                    href={href}
                    {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    className="group -mx-3 flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-mint/6"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-mint/8 text-mist ring-1 ring-mint/15 transition-colors group-hover:bg-mint group-hover:text-pine">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-fog">{title}</span>
                      <span className="block truncate font-medium text-mist">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={sendByEmail}
            aria-label="Write to Luis"
            className="rounded-[1.25rem] bg-mint/5 p-5 ring-1 ring-mint/10 sm:p-7 lg:p-8"
          >
            <label htmlFor="subject" className="block text-sm font-medium text-mist">
              Subject
            </label>
            <input id="subject" name="subject" type="text" required placeholder="Project idea" className={fieldClass} />

            <label htmlFor="message" className="mt-5 block text-sm font-medium text-mist">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="6"
              required
              placeholder="Tell me about your project..."
              className={`${fieldClass} resize-none`}
            />

            <button
              type="submit"
              aria-describedby="send-note"
              className="mt-6 w-full cursor-pointer rounded-full bg-mint px-6 py-3.5 font-semibold text-pine transition-colors hover:bg-white"
            >
              Send by email
            </button>
            <p id="send-note" className="mt-3 text-center text-sm text-fog">
              Opens your email app with your message ready to send.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
