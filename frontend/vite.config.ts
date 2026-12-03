import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// The backend runs on http://localhost:5219 (see launchSettings.json).
// The dev server forwards these paths to it, so the browser only talks to
// one origin and we need no CORS setup.
const backendUrl = 'http://localhost:5219'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': backendUrl,
      '/health': backendUrl,
    },
  },
})
