import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Full project details: title, every image and video, description, technologies and links.
// Small screens get a full-screen sheet (title, photos, then details); large screens get a
// centered window with the photos on the left and the details on the right. `opening` is a number
// that changes every time it is asked to open.
const ProjectModal = ({ project, opening, onClose }) => {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const photosRef = useRef(null);
  const videoRef = useRef(null);
  const stripRef = useRef(null);
  const thumbRefs = useRef([]);
  const settle = useRef(0); // timer that fires once the photos stop moving
  const steering = useRef(false); // true while a button, not a finger, moves the photos
  const pressStartedOnBackdrop = useRef(false);
  const [index, setIndex] = useState(0);

  const { media } = project;
  const total = media.length;
  const videoIndex = media.findIndex((entry) => entry.type === 'video');
  const titleId = `${project.id}-title`;
  const descriptionId = `${project.id}-description`;

  // Open as a modal: the browser traps focus, makes the page inert and closes it on Escape.
  // The guard keeps React's StrictMode double effect from opening it twice.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, [opening]);

  useEffect(() => () => clearTimeout(settle.current), []);

  // The video stops when you leave it
  useEffect(() => {
    if (index !== videoIndex) videoRef.current?.pause();
  }, [index, videoIndex]);

  // Closing through the dialog (instead of unmounting it) lets the browser return focus to
  // the project that opened it. It unmounts once it has faded out, unless it reopened.
  const close = () => dialogRef.current?.close();

  const handleClose = () => {
    const dialog = dialogRef.current;
    videoRef.current?.pause();
    Promise.allSettled(dialog.getAnimations().map((animation) => animation.finished)).then(() => {
      if (!dialog.open) onClose();
    });
  };

  // Scroll the thumbnail strip sideways (and only sideways) so the current one is visible.
  const revealThumb = (thumbIndex, behavior) => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[thumbIndex];
    if (!strip || !thumb) return;
    const stripBox = strip.getBoundingClientRect();
    const thumbBox = thumb.getBoundingClientRect();
    const margin = 20;
    let delta = 0;
    if (thumbBox.left < stripBox.left + margin) delta = thumbBox.left - stripBox.left - margin;
    else if (thumbBox.right > stripBox.right - margin) delta = thumbBox.right - stripBox.right + margin;
    if (delta) strip.scrollBy({ left: delta, behavior });
  };

  // Only a step to the photo next door slides; longer jumps, and the keyboard, are instant.
  const show = (nextIndex, { instant = false } = {}) => {
    const next = (nextIndex + total) % total;
    const photos = photosRef.current;
    const slides = !instant && !reducedMotion() && Math.abs(next - index) === 1;
    steering.current = true;
    setIndex(next);
    photos.scrollTo({ left: next * photos.clientWidth, behavior: slides ? 'smooth' : 'instant' });
    revealThumb(next, slides ? 'smooth' : 'instant');
  };

  // Swiping is the browser's own scrolling; this only notes which photo it is on.
  const handlePhotosScroll = () => {
    const photos = photosRef.current;
    const sync = () => {
      const current = Math.round(photos.scrollLeft / photos.clientWidth);
      if (current !== index && media[current]) {
        setIndex(current);
        revealThumb(current, 'smooth');
      }
    };
    if (!steering.current) sync();
    clearTimeout(settle.current);
    settle.current = setTimeout(() => {
      steering.current = false;
      sync();
    }, 120);
  };

  const watchDemo = () => {
    // On small screens the details sit below the photos: bring the video back into view.
    scrollRef.current?.scrollTo({ top: 0, behavior: reducedMotion() ? 'instant' : 'smooth' });
    show(videoIndex);
    videoRef.current?.play().catch(() => {});
  };

  const handleKeyDown = (event) => {
    // Arrow keys on a focused video seek it; leave those alone.
    if (event.target.tagName === 'VIDEO') return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1, { instant: true });
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1, { instant: true });
    }
  };

  // Clicking the dimmed backdrop closes the modal. Checking where the press started keeps
  // a text selection that ends outside the window from closing it.
  const handlePointerDown = (event) => {
    pressStartedOnBackdrop.current = event.target === event.currentTarget;
  };

  const handleClick = (event) => {
    if (event.target === event.currentTarget && pressStartedOnBackdrop.current) close();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={handleClose}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="window m-0 h-full max-h-none w-full max-w-none overflow-hidden p-0 text-bone lg:m-auto lg:h-fit lg:w-[min(74rem,calc(100%_-_4rem))] lg:rounded-[2.25rem] lg:border lg:border-ice/40"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className="btn btn-solid btn-round absolute top-[max(0.75rem,env(safe-area-inset-top))] right-3 z-20 lg:top-5 lg:right-5"
      >
        <X size={22} aria-hidden="true" />
      </button>

      {/* Small screens: the whole sheet scrolls. Large screens: a two-column grid where only
          the details column scrolls. */}
      <div
        ref={scrollRef}
        className="window-grid h-full overflow-y-auto overscroll-contain lg:grid lg:h-auto lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[auto_minmax(0,1fr)] lg:overflow-hidden"
      >
        <div
          className="bg-coal px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pr-20 pb-5 lg:col-start-2 lg:row-start-1 lg:px-8 lg:bg-royal/25 lg:pt-8 lg:pr-20 lg:pb-0"
        >
          <h2 id={titleId} className="metal text-[2rem] leading-[1.15] text-balance wrap-anywhere">
            {project.title}
          </h2>
        </div>

        {/* Photos and video */}
        <div className="min-w-0 pb-5 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div
            ref={photosRef}
            onScroll={handlePhotosScroll}
            role="group"
            aria-label="Photos"
            tabIndex={-1}
            className="photos outline-none"
          >
            {media.map((item) => (
              <div key={item.src} className="photo">
                {item.type === 'video' ? (
                  <video
                    ref={videoRef}
                    src={item.src}
                    poster={item.poster}
                    controls
                    playsInline
                    preload="none"
                    aria-label={item.alt}
                    className="bg-night"
                  />
                ) : (
                  <img src={item.src} alt={item.alt} loading="lazy" decoding="async" draggable="false" />
                )}
              </div>
            ))}
          </div>

          {total > 1 && (
            <div className="flex items-center gap-2 pr-5 lg:pr-8">
              <div ref={stripRef} className="min-w-0 flex-1 overflow-x-auto px-5 py-1 [scrollbar-width:none] lg:px-8">
                <ul className="flex w-max gap-2">
                  {media.map((thumb, thumbIndex) => {
                    const isCurrent = thumbIndex === index;
                    return (
                      <li key={thumb.src}>
                        <button
                          ref={(element) => {
                            thumbRefs.current[thumbIndex] = element;
                          }}
                          type="button"
                          onClick={() => show(thumbIndex)}
                          aria-label={`Show ${thumbIndex + 1} of ${total}: ${thumb.alt}`}
                          aria-current={isCurrent ? 'true' : undefined}
                          className={`relative block h-12 w-18 cursor-pointer overflow-hidden rounded-xl border-2 transition-opacity duration-150 focus-visible:-outline-offset-3 ${
                            isCurrent ? 'border-frost' : 'border-bone/30 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={thumb.type === 'video' ? thumb.poster : thumb.src}
                            alt=""
                            className="h-full w-full object-cover object-top"
                          />
                          {thumb.type === 'video' && (
                            <span className="absolute inset-0 grid place-items-center bg-night/50 text-bone">
                              <Play size={16} fill="currentColor" aria-hidden="true" />
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <button type="button" onClick={() => show(index - 1)} aria-label="Previous photo" className="btn btn-line btn-round">
                <ChevronLeft size={22} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => show(index + 1)} aria-label="Next photo" className="btn btn-line btn-round">
                <ChevronRight size={22} aria-hidden="true" />
              </button>
            </div>
          )}

          <div className="mt-3 flex min-h-[2lh] items-start justify-between gap-6 px-5 leading-snug lg:px-8">
            <p aria-live="polite" className="text-pretty">
              {media[index].alt}
            </p>
            <p className="shrink-0 text-bone/75 tabular-nums">
              {index + 1} of {total}
            </p>
          </div>
        </div>

        {/* Details */}
        <div
          className="bg-coal px-5 pt-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] lg:col-start-2 lg:row-start-2 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:px-8 lg:bg-royal/25 lg:pt-5 lg:pb-8"
        >
          <p id={descriptionId} className="max-w-[65ch] leading-relaxed text-pretty">
            {project.description}
          </p>

          <h3 className="mt-6 font-bold">Built with</h3>
          <p className="mt-1 leading-relaxed">{project.technologies.join(', ')}</p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {videoIndex !== -1 && (
              <button type="button" onClick={watchDemo} className="btn btn-solid">
                <Play size={15} fill="currentColor" aria-hidden="true" />
                Watch demo
              </button>
            )}

            {project.repository && (
              <a href={project.repository} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                <FaGithub size={18} aria-hidden="true" />
                {project.repositoryLabel ?? 'Source code'}
              </a>
            )}

            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                <FaExternalLinkAlt size={14} aria-hidden="true" />
                Live site
              </a>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default ProjectModal;
