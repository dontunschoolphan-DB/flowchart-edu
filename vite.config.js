import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// เปลี่ยน 'flowchart-edu' เป็นชื่อ Repository บน GitHub ที่คุณจะสร้าง
export default defineConfig({
  plugins: [react()],
  base: '/flowchart-edu/', 
})
