import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // "/" for local dev and custom domains; "/<repo>/" for GitHub Pages project sites.
  // Set VITE_BASE at build time (the deploy workflow does this automatically).
  base: process.env.VITE_BASE ?? '/',
})
