import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';

const SWIPE_THRESHOLD = 50;

const ProjectGallery = ({ project, startIndex = 0, autoplay = false, onClose }) => {
  const dialogRef = useRef(null);
  const activeThumbRef = useRef(null);
  const touchStartX = useRef(null);
  const [index, setIndex] = useState(startIndex);
  const [shouldAutoplay, setShouldAutoplay] = useState(autoplay);

  const { media, title } = project;
  const item = media[index];
  const total = media.length;
  const titleId = `${project.id}-gallery-title`;

  // Open as a modal: the browser traps focus, makes the page inert and closes it on Escape.
  // The guard keeps React's StrictMode double effect from opening it twice.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  // Keep the current thumbnail in view when the strip is wider than the screen.
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    activeThumbRef.current?.scrollIntoView({
      block: 'nearest',
      inline: 'nearest',
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [index]);

  // Closing through the dialog (instead of unmounting it) lets the browser
  // return focus to the button that opened the gallery.
  const close = () => dialogRef.current?.close();

  const show = (nextIndex) => {
    setShouldAutoplay(false);
    setIndex((nextIndex + total) % total);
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

  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) > SWIPE_THRESHOLD) show(index + (deltaX < 0 ? 1 : -1));
  };

  // A click on the empty space around the media closes the gallery.
  const handleClick = (event) => {
    if (event.target === event.currentTarget || event.target.dataset.galleryBackdrop !== undefined) {
      close();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={handleClick}
      className="m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-[#020c0c]/97 p-0 text-white backdrop-blur-md backdrop:bg-transparent motion-safe:animate-gallery-fade"
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h3 id={titleId} className="truncate text-base font-semibold text-[#DAF1DE] sm:text-lg">
              {title}
            </h3>
            <p className="text-sm text-[#8EB69B]">
              {index + 1} of {total}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close gallery"
            className="shrink-0 rounded-full p-2 text-[#DAF1DE] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12c155]"
          >
            <X size={24} />
          </button>
        </div>

        <div className="relative min-h-0 flex-1" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <div
            data-gallery-backdrop=""
            className="absolute inset-0 flex items-center justify-center px-4 [container-type:size] sm:px-20"
          >
            {item.type === 'video' ? (
              <video
                key={item.src}
                src={item.src}
                poster={item.poster}
                controls
                playsInline
                preload="metadata"
                autoPlay={shouldAutoplay}
                aria-label={item.alt}
                className="aspect-video w-[min(100cqw,100cqh*16/9)] rounded-lg bg-black"
              />
            ) : (
              <img
                key={item.src}
                src={item.src}
                alt={item.alt}
                className="max-h-full max-w-full rounded-lg object-contain motion-safe:animate-gallery-fade"
              />
            )}
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                onClick={() => show(index - 1)}
                aria-label="Previous"
                className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-[#0B2B26]/90 p-2.5 text-[#DAF1DE] ring-1 ring-[#163832] transition-colors hover:bg-[#09663f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12c155] sm:left-5"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                onClick={() => show(index + 1)}
                aria-label="Next"
                className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-[#0B2B26]/90 p-2.5 text-[#DAF1DE] ring-1 ring-[#163832] transition-colors hover:bg-[#09663f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12c155] sm:right-5"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        <p aria-live="polite" className="mx-auto max-w-2xl shrink-0 px-6 pt-4 text-center text-sm text-gray-300">
          {item.alt}
        </p>

        <div className="shrink-0 overflow-x-auto px-4 pt-3 pb-5">
          <ul className="mx-auto flex w-max gap-2">
            {media.map((thumb, thumbIndex) => {
              const isCurrent = thumbIndex === index;
              return (
                <li key={thumb.src}>
                  <button
                    ref={isCurrent ? activeThumbRef : undefined}
                    type="button"
                    onClick={() => show(thumbIndex)}
                    aria-label={`Show ${thumbIndex + 1} of ${total}: ${thumb.alt}`}
                    aria-current={isCurrent ? 'true' : undefined}
                    className={`relative block h-10 w-16 overflow-hidden sm:h-12 sm:w-20 rounded-md ring-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#12c155] ${
                      isCurrent ? 'opacity-100 ring-[#12c155]' : 'opacity-50 ring-transparent hover:opacity-90'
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
      </div>
    </dialog>
  );
};

export default ProjectGallery;
