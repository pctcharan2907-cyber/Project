import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/FWD_project/',
  plugins: [react()],
  server: {
    port: 3000
  }
})
