import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    watch: {
      usePolling: true, // Útil en Docker para que detecte cambios en Kubuntu/Linux
    },
    hmr: {
      clientPort: 80, // Le avisa al navegador que el "Hot Reload" va por el 80
    },
  },
})
