# Engineering & System Environment Blueprint

## 1. Hardware & Runtime Specifications
- **Hardware Profile**: Apple Silicon M1 Mac Mini (Isolated local filesystem sandbox)
- **Execution Matrix**: Node.js `v22.22.1` / NPM `11.12.1`
- **Build Engine**: Vite `v6.2.0` linked to `@apps-in-toss/web-framework` and `vite-plugin-pwa`.

## 2. Unambiguous File Manifest Declarations
To bypass cross-origin security traps and bundle-compilation validation failures, configurations must remain locked to the `nagok-m01-english-pwa` naming schema [💬].

- **`granite.config.ts`**:
```typescript
import { defineConfig } from '@apps-in-toss/web-framework/config';
export default defineConfig({
  appName: 'nagok-m01-english-pwa',
  brand: { displayName: '나곡중 영어단어장', primaryColor: '#3182F6', icon: '' },
  web: { host: 'localhost', port: 5173, commands: { dev: 'vite', build: 'vite build' } },
  outdir: 'dist',
  permissions: [],
});
```

## 3. Mandatory PWA Cache Architecture
The web framework leverages `vite-plugin-pwa` to initialize automated service worker scripts. All static compilation steps output an offline-capable `registerSW.js` file alongside a web app `manifest.json`. This enables students to launch and consume the English flashcards on their mobile home screen even when disconnected from cellular service.

## 4. Detached Event Listener Regulation
Inline script definitions inside the HTML structure (e.g., `<button onclick="...">`) are completely banned. Vite's production tree-shaking parser drops loose functional allocations during minification. Every interface behavior must bind programmatically during the initial window configuration:

```javascript
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('nextBtn').addEventListener('click', nextCardCallback);
});
```
