import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // 로컬 개발 시 /api/* 요청을 `npm run server`로 띄운 Express 서버(4000)로 전달한다.
      // 배포 환경(Vercel)에서는 api/exchange-rate.js 서버리스 함수가 같은 경로를 처리한다.
      "/api": {
        target: "http://localhost:4000",
        changeOrigin: true,
      },
    },
  },
})
