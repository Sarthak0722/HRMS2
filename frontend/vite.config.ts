import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api/auth': 'http://localhost:3001',
      '/api/departments': 'http://localhost:3002',
      '/api/employees': 'http://localhost:3003'
    }
  }
})
