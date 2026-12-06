# Portfolio

Personal portfolio of Luis Saravia, built with React, Vite and Tailwind CSS.

**Live site:** https://luis-saravia.vercel.app

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173/

## Add or edit a project

Projects are listed in `src/data/projects.js`. To add one, put its images in
`src/assets/projects/<project-name>/`, import them in that file and add an entry.
Projects appear as glass tiles in a bento grid, in the order of that file, followed by
a "More on GitHub" tile. Each tile shows only the first image (the cover) and the
project name; clicking it opens a window with the description, technologies, links and
every image or video. Set `tile: 'wide'` (two columns) or `tile: 'tall'` (two rows on
large screens) to change a tile's shape, and `coverPosition` to choose which part of the
cover stays visible when the tile crops it.

## Change the look

The whole page is glass over a green light:

- `src/index.css` holds the colors (`--color-*` in `@theme`), the light behind every
  section (`.page-light`, fixed to the window so the panels slide over it as you scroll)
  and the two kinds of glass: `glass` (clear, for tiles and photo frames) and
  `glass-smoke` (darker, for panels with text).
- The font is Mona Sans, installed with the project (`@fontsource-variable/mona-sans`).
  The name and the logo use its expanded width.
- The glass turns solid for visitors whose system asks for less transparency (on
  Windows: Settings → Accessibility → Visual effects → Transparency effects).

The contact form has no server: "Send by email" opens the visitor's email app with a new
message to the address in `src/components/ContactSection.jsx`, subject and text filled in.

## Deploy

Production runs on Vercel (project `luis-saravia`), which is connected to this
repository: every push to `main` deploys https://luis-saravia.vercel.app, and pushes
to other branches get their own preview URL.

The old GitHub Pages address (https://spidey456.github.io/Portfolio/) only redirects
to the Vercel site; the `gh-pages` branch holds that redirect page.

The image shown when the link is shared on social media is `public/og-image.jpg`
(1200×630), set in the `og:image` tags of `index.html`.
