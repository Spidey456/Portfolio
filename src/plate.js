// Outlines of the black plates the page is built from (drawn by components/Plate.jsx). Each is a
// list of corners, [x, y, how round], for a plate of w by h pixels; `rem` is the root text size.

// An SVG path through the corners. The ones that point inwards come out as soft as the others,
// which is what makes a notch look poured instead of cut.
export const outline = (corners) => {
  const towards = ([x, y], [tx, ty], distance) => {
    const length = Math.hypot(tx - x, ty - y) || 1;
    return [x + ((tx - x) * distance) / length, y + ((ty - y) * distance) / length];
  };
  const text = (point) => point.map((n) => n.toFixed(1)).join(' ');

  const path = corners.map((corner, i) => {
    const before = corners.at(i - 1);
    const after = corners[(i + 1) % corners.length];
    const room = Math.min(
      Math.hypot(before[0] - corner[0], before[1] - corner[1]),
      Math.hypot(after[0] - corner[0], after[1] - corner[1]),
    );
    const round = Math.min(corner[2], room / 2);
    const curve = [
      towards(corner, before, round * 0.4),
      towards(corner, after, round * 0.4),
      towards(corner, after, round),
    ];
    return `${i ? 'L' : 'M'}${text(towards(corner, before, round))}C${curve.map(text).join(' ')}`;
  });
  return `${path.join('')}Z`;
};

// Two tabs on top with a notch between them, where a label sits
export const notched = (w, h, rem) => {
  const roomy = w > 700;
  const tab = roomy ? w * 0.27 : w * 0.235;
  const depth = (roomy ? 3.75 : 3.25) * rem;
  const outer = (roomy ? 2.75 : 2) * rem;
  const inner = (roomy ? 1.9 : 1.6) * rem;
  return [
    [0, 0, outer],
    [tab, 0, inner],
    [tab, depth, inner],
    [w - tab, depth, inner],
    [w - tab, 0, inner],
    [w, 0, outer],
    [w, h, outer],
    [0, h, outer],
  ];
};

// Two corners cut out of one side: a square one on top, for an icon, and a long one below, for a
// button. `flip` puts them on the right.
export const stepped = ({ icon, button, flip }) => (w, h, rem) => {
  const outer = (w > 700 ? 2.75 : 2) * rem;
  const inner = 1.4 * rem;
  const x = (n) => (flip ? w - n : n);
  return [
    [x(icon * rem), 0, outer],
    [x(w), 0, outer],
    [x(w), h, outer],
    [x(button[0] * rem), h, outer],
    [x(button[0] * rem), h - button[1] * rem, inner],
    [x(0), h - button[1] * rem, outer],
    [x(0), icon * rem, outer],
    [x(icon * rem), icon * rem, inner],
  ];
};
