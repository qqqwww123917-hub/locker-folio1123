import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/locker-folio1123/',
  plugins: [react()],
  server: { host: true, port: 5178 },
  preview: { host: true, port: 4178 },
})
