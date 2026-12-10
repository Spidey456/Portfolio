// Last step of `npm run build`: writes the page's text into dist/index.html, so search engines
// and link previews read it without running any JavaScript. main.jsx then takes it over.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { render } from './dist-ssr/entry-server.js'

const PAGE = new URL('./dist/index.html', import.meta.url)
const EMPTY = '<div id="root"></div>'

const page = await readFile(PAGE, 'utf8')
if (!page.includes(EMPTY)) throw new Error(`prerender: ${EMPTY} is not in dist/index.html`)

// React asks for the photo early; index.html already does
const app = render().replace(/^(<link rel="preload"[^>]*>)+/, '')
await writeFile(PAGE, page.replace(EMPTY, () => `<div id="root">${app}</div>`))
await rm(new URL('./dist-ssr', import.meta.url), { recursive: true })
