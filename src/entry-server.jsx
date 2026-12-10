import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

// The page as HTML, for prerender.mjs
export const render = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
