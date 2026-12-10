import { useEffect, useId, useRef, useState } from 'react';
import { outline } from '../plate';

// A plate of blue glass behind its parent's content, as big as the parent. `shape` is one of the
// outlines in plate.js; its colours are --plate-top and --plate-end in index.css.
const Plate = ({ shape }) => {
  const box = useRef(null);
  const id = useId().replace(/\W/g, '');
  const [size, setSize] = useState(null);

  useEffect(() => {
    const element = box.current;
    const observer = new ResizeObserver(() => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      setSize({ w: element.offsetWidth, h: element.offsetHeight, rem });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const path = size && outline(shape(size.w, size.h, size.rem));

  return (
    <div ref={box} className="plate" aria-hidden="true">
      {size?.w > 0 && <div className="plate-frost" style={{ clipPath: `path("${path}")` }} />}
      {size?.w > 0 && (
        <svg width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`}>
          <linearGradient id={`body${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--plate-top)' }} />
            <stop offset="1" style={{ stopColor: 'var(--plate-end)' }} />
          </linearGradient>
          {/* the rim, where the light catches it */}
          <linearGradient id={`rim${id}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#cbe9fd" stopOpacity="0.8" />
            <stop offset="0.3" stopColor="#6ab9ff" stopOpacity="0.45" />
            <stop offset="0.7" stopColor="#6ab9ff" stopOpacity="0.45" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          {/* the sheet of light across it, the gleam under the rim, and two sparks, in opposite corners */}
          <linearGradient id={`sheen${id}`} x1="0" y1="0" x2="0.55" y2="1">
            <stop offset="0" stopColor="#cbe9fd" stopOpacity="0.2" />
            <stop offset="0.45" stopColor="#cbe9fd" stopOpacity="0" />
          </linearGradient>
          <radialGradient id={`gleam${id}`} cx="1" cy="0" r="0.45">
            <stop offset="0" stopColor="#6ab9ff" stopOpacity="0.36" />
            <stop offset="1" stopColor="#6ab9ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`spark${id}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#cbe9fd" stopOpacity="0.9" />
            <stop offset="0.07" stopColor="#cbe9fd" stopOpacity="0" />
            <stop offset="0.93" stopColor="#fff" stopOpacity="0" />
            <stop offset="1" stopColor="#fff" />
          </linearGradient>
          <clipPath id={`in${id}`}>
            <path d={path} />
          </clipPath>
          <filter id={`soft${id}`} filterUnits="userSpaceOnUse" x="0" y="0" width={size.w} height={size.h}>
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id={`fine${id}`} filterUnits="userSpaceOnUse" x="0" y="0" width={size.w} height={size.h}>
            <feGaussianBlur stdDeviation="1.6" />
          </filter>

          <path d={path} fill={`url(#body${id})`} />
          <g clipPath={`url(#in${id})`} fill="none">
            <path d={path} fill={`url(#sheen${id})`} className="plate-sheen" />
            <path d={path} fill={`url(#gleam${id})`} />
            <path d={path} stroke="#3781fc" strokeOpacity="0.6" strokeWidth="14" filter={`url(#soft${id})`} />
            <path d={path} stroke={`url(#spark${id})`} strokeWidth="8" filter={`url(#fine${id})`} />
          </g>
          <path d={path} fill="none" stroke={`url(#rim${id})`} strokeWidth="1.25" />
        </svg>
      )}
    </div>
  );
};

export default Plate;
