import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/altura-strategies/', 
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0', // Allow access from any device on the network
    port: 5173,       // Specify port
    strictPort: true, // Don't try other ports if 5173 is taken
  },
})
