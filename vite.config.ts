import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    base: '/Faro/',
  plugins: [react(), tailwindcss()],
  // strictPort: si el puerto 3000 está ocupado, avisa con un error en lugar de usar otro.
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
})
