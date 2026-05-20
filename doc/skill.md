# OPERATIONAL TERMINAL COMMAND CHEAT-SHEET

## 1. System Compilation Sequence (Xcode/Gradle-Grade Build)
```bash
cd ~/Developer/workspaces/nagok-m01-english-pwa
rm -rf dist nagok-m01-english-pwa.ait .vercel
npm run build
```

## 2. Cloud Domain Synchronization (Web Deployment)
```bash
vercel ./dist --prod --force
# Enforce Name: nagok-m01-english-pwa-web
```

## 3. Source Safe Backup (GitHub Sync)
```bash
git add .
git commit -m "build: synchronized unified PWA file system"
git push origin main
```
