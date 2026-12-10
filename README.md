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
Each project fills a screen, in the order of that file, followed by a "More on GitHub" link.
The screen shows the project's name, its first image (the cover), its `summary` and its
technologies; clicking it opens a window with the description, links and every image or video.
Set `coverPosition` to choose which part of the cover stays visible when it is cropped, and `icon`
to choose the icon that opens it from the first screen.

## Change the look

The page is liquid glass in six blues (`#03195b` to `#cbe9fd`) over an out-of-focus room. The photo keeps
its own colors, and the covers of the projects are blue until you point at them.

- `src/index.css` holds the colors (`--color-*` in `@theme`), the buttons and all the motion.
  What moves with the scroll (the photo, the words of About, the tools, the projects) is a CSS
  animation tied to the scrollbar; `src/useScrub.js` is only for browsers that cannot do that. Visitors
  who ask their system for less motion get a still page.
- Text is in Mona Sans and titles in Anton. Both are installed with the project (`@fontsource`).
- The notched shapes are outlines in `src/plate.js`, drawn by `src/components/Plate.jsx`.
- The photo of the hero is `src/assets/portrait.webp`, cut out of `hero.png`.
- The text of About is `TEXT` in `src/components/AboutSection.jsx`. The tools are `ROWS` in
  `src/components/Tools.jsx` and the icons in `TOOLS` in `src/components/HeroSection.jsx`.

The contact form has no server: "Send by email" opens the visitor's email app with a new
message to the address in `src/links.js`, subject and text filled in.

## Search engines

The title, the description and the structured data (schema.org) are in `index.html`; `public/` has
`robots.txt` and `sitemap.xml`. `npm run build` also writes the whole page as HTML (`prerender.mjs`),
so they can read it without running JavaScript.

## Deploy

Production runs on Vercel (project `luis-saravia`), which is connected to this
repository: every push to `main` deploys https://luis-saravia.vercel.app, and pushes
to other branches get their own preview URL.

The old GitHub Pages address (https://spidey456.github.io/Portfolio/) only redirects
to the Vercel site; the `gh-pages` branch holds that redirect page.

The image shown when the link is shared on social media is `public/og-image.jpg`
(1200×630), set in the `og:image` tags of `index.html`.
