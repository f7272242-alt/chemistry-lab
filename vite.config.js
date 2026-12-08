import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  // GitHub Pages uses /chemistry-lab/; Android packages the site locally.
  base: mode === 'android' ? './' : '/chemistry-lab/',
  plugins: [react()],
}))
