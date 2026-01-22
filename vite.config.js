import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: '/admin/', // <--- AGREGA ESTA LÍNEA (Con las diagonales al inicio y final)
})
