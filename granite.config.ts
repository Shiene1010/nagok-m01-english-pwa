import { defineConfig } from '@apps-in-toss/web-framework/config';

export default defineConfig({
  appName: 'nagok-m01-english-pwa', 
  brand: {
    displayName: '나곡중 영어단어장',
    primaryColor: '#3182F6',
    icon: ''
  },
  web: {
    host: 'localhost',
    port: 5173,
    commands: { dev: 'vite', build: 'vite build' },
  },
  outdir: 'dist',
  permissions: [],
});
