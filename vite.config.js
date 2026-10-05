import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const LOCAL_BACKEND = env.VITE_SERVER_URL || 'http://localhost:5005'
  const PROD_BACKEND = 'https://ngo-backend-j2lt.onrender.com'

  return {
    plugins: [react()],
    define: mode === 'production' && !env.VITE_API_BASE ? {
      'import.meta.env.VITE_API_BASE': JSON.stringify(`${PROD_BACKEND}/api`),
      'import.meta.env.VITE_SERVER_URL': JSON.stringify(PROD_BACKEND),
    } : {},
    server: {
      port: 5174,
      proxy: {
        '/api': {
          target: LOCAL_BACKEND,
          changeOrigin: true,
          secure: false,
        },
        '/uploads': {
          target: LOCAL_BACKEND,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  }
})

