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
Each card shows only the first image (the cover) and the project name; clicking it
opens a window with the description, technologies, links and every image or video.

## Deploy

Production runs on Vercel (project `luis-saravia`), which is connected to this
repository: every push to `main` deploys https://luis-saravia.vercel.app, and pushes
to other branches get their own preview URL.

The old GitHub Pages address (https://spidey456.github.io/Portfolio/) only redirects
to the Vercel site; the `gh-pages` branch holds that redirect page.

The image shown when the link is shared on social media is `public/og-image.jpg`
(1200×630), set in the `og:image` tags of `index.html`.
