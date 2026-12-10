import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Mona Sans for text, Anton for the tall titles
import '@fontsource-variable/mona-sans/wght.css'
import '@fontsource/anton/latin-400.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
