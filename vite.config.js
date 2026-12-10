import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // entry-server.jsx carries its packages with it: Node cannot load react-icons by itself
  ssr: { noExternal: true },
})
