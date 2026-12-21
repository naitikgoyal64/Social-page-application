import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig(
  {
      server: {
        proxy: {
          "/users": "http://localhost:4000/api/v1",
          "/posts": "http://localhost:4000/api/v1"
        }
      },
    

    plugins: [react()],
  })
