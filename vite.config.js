import { defineConfig } from 'vite' // <--- เพิ่มบรรทัดนี้เข้ามา
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base : "/portfolio/" ,
  plugins: [react()],
})