import { useEffect } from 'react';

// Scroll-linked motion runs on CSS scroll timelines (see the "Scroll" part of index.css), off
// the main thread. This hook is only the fallback for browsers without them: it writes `--p`
// (0 to 1) on the element and the same keyframes follow it.
//
//   pin   the element is a tall track holding a sticky screen: 0 when the track reaches the
//         top of the window, 1 when its end reaches the bottom
//   read  0 when the element comes into view, 1 once it has been read

const needed = () =>
  !CSS.supports('animation-timeline: view()') &&
  !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const clamp01 = (n) => Math.min(1, Math.max(0, n));

const progress = (mode, rect, vh) =>
  mode === 'pin'
    ? clamp01(-rect.top / Math.max(1, rect.height - vh))
    : clamp01((vh * 0.75 - rect.top) / (rect.height + vh * 0.2));

export function useScrub(ref, mode) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !needed()) return undefined;

    let frame = 0;
    const measure = () => {
      frame = 0;
      el.style.setProperty('--p', progress(mode, el.getBoundingClientRect(), window.innerHeight).toFixed(4));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [ref, mode]);
}
