import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // This repository is published under /EduGM-Blog/ on GitHub Pages.
  base: '/EduGM-Blog/',
  plugins: [react()],
})
