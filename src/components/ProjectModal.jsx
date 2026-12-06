import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

const SWIPE_THRESHOLD = 50;

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint';

const roundButton = `rounded-full bg-mint/10 p-2.5 text-[#F0FAF2] ring-1 ring-mint/20 backdrop-blur-md transition-colors hover:bg-mint hover:text-pine ${focusRing}`;

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

// Full project details: title, every image and video, description, technologies and links.
// Small screens get a full-screen sheet (title, photos, then details); large screens get
// a centered window with the photos on the left and the details on the right.
const ProjectModal = ({ project, onClose }) => {
  const dialogRef = useRef(null);
  const scrollRef = useRef(null);
  const videoRef = useRef(null);
  const stripRef = useRef(null);
  const thumbRefs = useRef([]);
  const touchStart = useRef(null);
  const pressStartedOnBackdrop = useRef(false);
  const [index, setIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(false);

  const { media } = project;
  const item = media[index];
  const total = media.length;
  const videoIndex = media.findIndex((entry) => entry.type === 'video');
  const titleId = `${project.id}-title`;
  const descriptionId = `${project.id}-description`;

  // Open as a modal: the browser traps focus, makes the page inert and closes it on Escape.
  // The guard keeps React's StrictMode double effect from opening it twice.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // Closing through the dialog (instead of unmounting it) lets the browser
  // return focus to the project that opened it.
  const close = () => dialogRef.current?.close();

  // Scroll the thumbnail strip sideways (and only sideways) so the current one is visible.
  const revealThumb = (thumbIndex) => {
    const strip = stripRef.current;
    const thumb = thumbRefs.current[thumbIndex];
    if (!strip || !thumb) return;
    const stripBox = strip.getBoundingClientRect();
    const thumbBox = thumb.getBoundingClientRect();
    const margin = 20;
    let delta = 0;
    if (thumbBox.left < stripBox.left + margin) delta = thumbBox.left - stripBox.left - margin;
    else if (thumbBox.right > stripBox.right - margin) delta = thumbBox.right - stripBox.right + margin;
    if (delta) strip.scrollBy({ left: delta, behavior: scrollBehavior() });
  };

  const show = (nextIndex) => {
    const next = (nextIndex + total) % total;
    setAutoplay(false);
    setIndex(next);
    revealThumb(next);
  };

  const watchDemo = () => {
    // On small screens the details sit below the photos: bring the video back into view.
    scrollRef.current?.scrollTo({ top: 0, behavior: scrollBehavior() });
    if (index === videoIndex) {
      videoRef.current?.play().catch(() => {});
    } else {
      setIndex(videoIndex);
      setAutoplay(true);
      revealThumb(videoIndex);
    }
  };

  const handleKeyDown = (event) => {
    // Arrow keys on a focused video seek it; leave those alone.
    if (event.target.tagName === 'VIDEO') return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      show(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      show(index - 1);
    }
  };

  // Swipe sideways on the photo to change it. Mostly vertical moves scroll the sheet,
  // and two-finger gestures (pinch zoom) are ignored.
  const handleTouchStart = (event) => {
    touchStart.current =
      event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : null;
  };

  const handleTouchEnd = (event) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const deltaX = event.changedTouches[0].clientX - start.x;
    const deltaY = event.changedTouches[0].clientY - start.y;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD && Math.abs(deltaX) > Math.abs(deltaY)) {
      show(index + (deltaX < 0 ? 1 : -1));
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
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className="m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-[#061a17] p-0 text-white backdrop:bg-[#020c0c]/55 backdrop:backdrop-blur-md motion-safe:animate-modal-in motion-safe:backdrop:animate-fade-in lg:m-auto lg:h-[min(780px,calc(100%_-_4rem))] lg:w-[min(1240px,calc(100%_-_4rem))] lg:rounded-[1.75rem] lg:border lg:border-mint/15 lg:bg-[#0b2b26]/60 lg:shadow-[0_40px_120px_-40px_rgb(0_0_0/0.85)] lg:backdrop-blur-2xl lg:backdrop-saturate-150 lg:reduce-transparency:bg-[#0b2b26] lg:reduce-transparency:backdrop-blur-none"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Close"
        className={`absolute top-3 right-3 z-20 rounded-full bg-[#020c0c]/60 p-2 text-[#F0FAF2] ring-1 ring-mint/20 backdrop-blur-md transition-colors hover:bg-mint hover:text-pine lg:top-5 lg:right-5 lg:bg-mint/10 ${focusRing}`}
      >
        <X size={22} />
      </button>

      {/* Small screens: the whole sheet scrolls. Large screens: a two-column grid where
          only the details column scrolls. */}
      <div
        ref={scrollRef}
        className="h-full overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_minmax(0,1fr)] lg:overflow-hidden xl:grid-cols-[minmax(0,1fr)_380px]"
      >
        <div className="px-5 pt-5 pr-16 pb-4 lg:col-start-2 lg:row-start-1 lg:border-l lg:border-mint/10 lg:px-8 lg:pt-7 lg:pr-18 lg:pb-0">
          <h2 id={titleId} className="text-2xl leading-tight font-bold tracking-tight text-[#F0FAF2] lg:text-[1.75rem]">
            {project.title}
          </h2>
        </div>

        {/* Photos and video */}
        <div className="flex flex-col bg-black/40 lg:col-start-1 lg:row-span-2 lg:min-h-0">
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative h-[min(55dvh,80vw)] shrink-0 sm:h-[min(60dvh,62vw)] lg:h-auto lg:min-h-0 lg:flex-1"
          >
            <div className="absolute inset-0 flex items-center justify-center p-4 [container-type:size] sm:px-16 sm:py-6">
              {item.type === 'video' ? (
                <video
                  key={item.src}
                  ref={videoRef}
                  src={item.src}
                  poster={item.poster}
                  controls
                  playsInline
                  preload="metadata"
                  autoPlay={autoplay}
                  aria-label={item.alt}
                  className="aspect-video w-[min(100cqw,100cqh*16/9)] rounded-lg bg-black"
                />
              ) : (
                <img
                  key={item.src}
                  src={item.src}
                  alt={item.alt}
                  className="max-h-full max-w-full rounded-lg object-contain motion-safe:animate-fade-in"
                />
              )}
            </div>

            {/* Phones swipe or tap the thumbnails instead, so the arrows don't cover the image */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => show(index - 1)}
                  aria-label="Previous image"
                  className={`absolute top-1/2 left-4 hidden -translate-y-1/2 sm:block ${roundButton}`}
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => show(index + 1)}
                  aria-label="Next image"
                  className={`absolute top-1/2 right-4 hidden -translate-y-1/2 sm:block ${roundButton}`}
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>

          <div className="flex items-start justify-between gap-4 px-5 pt-3 text-sm">
            <p aria-live="polite" className="text-[#c3d9cb]">
              {item.alt}
            </p>
            <p className="shrink-0 text-[#8EB69B] tabular-nums">
              {index + 1} of {total}
            </p>
          </div>

          {total > 1 && (
            <div ref={stripRef} className="overflow-x-auto px-5 pt-3 pb-5">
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
                        className={`relative block h-12 w-20 overflow-hidden rounded-lg ring-2 transition ${focusRing} ${
                          isCurrent ? 'opacity-100 ring-mint' : 'opacity-60 ring-mint/10 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={thumb.type === 'video' ? thumb.poster : thumb.src}
                          alt=""
                          className="h-full w-full object-cover object-top"
                        />
                        {thumb.type === 'video' && (
                          <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <Play size={16} fill="currentColor" />
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="px-5 pt-6 pb-10 lg:col-start-2 lg:row-start-2 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain lg:border-l lg:border-mint/10 lg:px-8 lg:pt-5">
          <p id={descriptionId} className="max-w-[65ch] text-[0.9375rem] leading-relaxed text-[#c3d9cb]">
            {project.description}
          </p>

          <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-mint/15 bg-mint/6 px-3 py-1 text-xs font-medium text-[#cfe6d6]"
              >
                {tech}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            {videoIndex !== -1 && (
              <button
                type="button"
                onClick={watchDemo}
                className={`inline-flex items-center gap-2 rounded-full bg-mint px-5 py-2.5 text-sm font-semibold text-pine transition-colors hover:bg-white ${focusRing}`}
              >
                <Play size={15} fill="currentColor" />
                Watch demo
              </button>
            )}

            {project.repository && (
              <a
                href={project.repository}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded text-sm font-semibold text-mint underline decoration-mint/35 underline-offset-4 transition-colors hover:decoration-mint ${focusRing}`}
              >
                <FaGithub size={18} />
                {project.repositoryLabel ?? 'Source code'}
              </a>
            )}

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 rounded text-sm font-semibold text-mint underline decoration-mint/35 underline-offset-4 transition-colors hover:decoration-mint ${focusRing}`}
              >
                <FaExternalLinkAlt size={14} />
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
