import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Mona Sans for text, Anton for the tall titles
import '@fontsource-variable/mona-sans/wght.css'
import '@fontsource/anton/latin-400.css'
import './index.css'
import App from './App.jsx'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The built page already has its text (see prerender.mjs); in development it is empty
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
