import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// Mona Sans with its width axis: the expanded name and logo, normal-width text
import '@fontsource-variable/mona-sans/wdth.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
