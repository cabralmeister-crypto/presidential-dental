import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works on a GitHub Pages project subpath
// (cabralmeister-crypto.github.io/presidential-dental) and anywhere else.
// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
})
