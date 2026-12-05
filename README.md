# Portfolio

Personal portfolio of Luis Saravia, built with React, Vite and Tailwind CSS.

**Live site:** https://spidey456.github.io/Portfolio/

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173/Portfolio/

## Add or edit a project

Projects are listed in `src/data/projects.js`. To add one, put its images in
`src/assets/projects/<project-name>/`, import them in that file and add an entry.
The first image of each project is used as the card cover; the rest appear in the
card's strip and in the gallery.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes it to the `gh-pages` branch. GitHub Pages serves that branch, so the live
site updates a minute or two after each push.
