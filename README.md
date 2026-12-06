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

The glass turns solid for visitors whose system asks for less transparency (on Windows:
Settings → Accessibility → Visual effects → Transparency effects).

## Deploy

Production runs on Vercel (project `luis-saravia`), which is connected to this
repository: every push to `main` deploys https://luis-saravia.vercel.app, and pushes
to other branches get their own preview URL.

The old GitHub Pages address (https://spidey456.github.io/Portfolio/) only redirects
to the Vercel site; the `gh-pages` branch holds that redirect page.

The image shown when the link is shared on social media is `public/og-image.jpg`
(1200×630), set in the `og:image` tags of `index.html`.
