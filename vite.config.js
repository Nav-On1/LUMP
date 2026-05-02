import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Change this to your desired port number
  },
  preview: {
    port: 8080, // Optional: for the production preview server
  }
})
