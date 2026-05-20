# Dual-Pipeline Release Operations Guide

## 1. The Unified Artifact Compilation
Run the local compiler inside your workspace terminal to package your source directory into ready-to-ship components:
```bash
npm run build
```
- **Web Artifact Output**: An offline-ready distribution module packaged neatly inside `/dist`.
- **App Binary Output**: A cryptographically sealed native bundle artifact: `nagok-m01-english-pwa.ait`.

## 2. Pipeline Alpha: Apps in Toss Submission
1. Enter your browser profile at the **Apps in Toss Developer Center**.
2. Create or open the application workspace designated as **`nagok-m01-english-pwa`**.
3. Access the **버전 관리 (Version Management)** portal pane.
4. Drag-and-drop your compiled **`nagok-m01-english-pwa.ait`** file into the validation upload box.
5. Provide version logs and commit to the platform review board review queue.

## 3. Pipeline Beta: Vercel Standalone Web Deployment
Push your fallback web instance directly to the cloud network without changing your current folder path structure [💬]:
```bash
vercel ./dist --prod --force
```
- **Configuration Parameter Matching**:
  - `Link to existing project?` ➡️ **no**
  - `What’s your project’s name?` ➡️ **`nagok-m01-english-pwa-web`**
- **Production Anchor Link**: `https://vercel.app`

## 4. Design Asset Compliance Map
Confirm that all uploaded design components match these absolute file dimensions [💬]:
- **`app_logo_600.png`**: 600 × 600 px (Application Icon / PWA Manifest Icon Anchor)
- **`app_thumbnail_1932.png`**: 1932 × 828 px (Store detail main promotional header)
- **`screenshot_portrait_01_main.png`**: 636 × 1048 px (Curriculum landing screen viewport)
- **`screenshot_portrait_02_study.png`**: 636 × 1048 px (Flashcard pronunciation layout)
- **`screenshot_portrait_03_lock.png`**: 636 × 1048 px (The 🔒 Ad Monetization Wall modal state)
- **`screenshot_landscape_01.png`**: 1504 × 741 px (Combined 가로형 presentation canvas)
