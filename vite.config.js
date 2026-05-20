import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  base: './', 
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '나곡중 영어단어장 PWA',
        short_name: '나곡중영어',
        description: '나곡중학교 1학년 1학기 영어 교과서 표현 학습 미니앱',
        theme_color: '#3182F6',
        background_color: '#F2F4F6',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          { src: 'assets/images/app_logo_600.png', sizes: '600x600', type: 'image/png' }
        ]
      }
    })
  ],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      output: {
        entryFileNames: 'assets/app.js',
        chunkFileNames: 'assets/[name].js',
        assetFileNames: 'assets/[name].[ext]'
      }
    }
  }
});
