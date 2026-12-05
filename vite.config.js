import process from 'node:process'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Vercel and local dev serve the site from the root. The GitHub Pages workflow
  // builds with BASE_PATH=/Portfolio/ because Pages serves it from that folder.
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
})
