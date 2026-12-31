import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// This repository is published as a GitHub Pages project site.
export default defineConfig({
  base: '/EduGM-Blog/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
})
