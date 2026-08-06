import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Project Pages URL: https://goothree.github.io/gu3Notes/
  base: '/gu3Notes/',
  plugins: [react()],
})
