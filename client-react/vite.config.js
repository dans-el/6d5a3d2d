import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Requests starting with /referrals are forwarded to the backend on :3001.
      // If you choose different route paths, update this key to match (e.g. '/api').
      '/referrals': 'http://localhost:3001',
    },
  },
})
