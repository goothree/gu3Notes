import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Root-relative assets for Cloudflare Pages (gu3notes.pages.dev)
  base: '/',
  plugins: [react()],
})
