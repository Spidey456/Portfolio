import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // Served from https://spidey456.github.io/Portfolio/ (GitHub Pages project site)
  base: '/Portfolio/',
  plugins: [react(), tailwindcss()],
})
