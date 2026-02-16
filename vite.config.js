import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/altura-strategies/', 
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0', 
    port: 5177,       
    strictPort: true, 
    allowedHosts: true // <--- Change this to 'true' to allow the VS Code link
  },
})