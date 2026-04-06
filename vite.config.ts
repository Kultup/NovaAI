import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on current mode (development/production)
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    server: {
      proxy: {
        '/api': {
          // Use VITE_OLLAMA_URL from .env
          target: env.VITE_OLLAMA_URL,
          changeOrigin: true,
        }
      }
    }
  }
})
