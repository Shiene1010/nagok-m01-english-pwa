# 이슈 보고서 — nagok-m01-english-pwa

> 작성일: 2026-05-20  
> 작성 근거: 프로젝트 구조 분석 + `.ait` 빌드 검증

---

## 1. Tailwind CSS 로딩 방식 문제

| 항목 | 내용 |
|---|---|
| **심각도** | 🔴 높음 |
| **위치** | `index.html` 8번 줄 |
| **현상** | `<script src="https://tailwindcss.com">` — 유효한 CDN URL이 아님 |
| **영향** | 프로덕션 환경에서 모든 Tailwind 유틸리티 클래스가 작동하지 않을 수 있음 |
| **해결 방안** | Tailwind Play CDN 사용: `<script src="https://cdn.tailwindcss.com"></script>` 또는 Vite 플러그인으로 전환 |

---

## 2. 광고 게이트 무한 루프 가능성

| 항목 | 내용 |
|---|---|
| **심각도** | 🟡 중간 |
| **위치** | `app.js` 61번, 120번 줄 |
| **현상** | `renderCard()`에서 `currentIdx === 3`이면 광고 모달 표시 → `onSuccess` 콜백에서 `currentIdx = 3`으로 재설정 → 다시 `renderCard()` 호출 시 또 광고 모달 진입 |
| **영향** | 광고 시청 후에도 카드 4~5번이 표시되지 않을 수 있음 |
| **해결 방안** | `onSuccess` 콜백에서 `currentIdx = 3` 대신 `currentIdx++` (또는 `currentIdx = 4`)로 변경하여 광고 이후 다음 카드로 이동 |

```diff
- onSuccess: () => { currentIdx = 3; renderCard(); },
+ onSuccess: () => { currentIdx++; renderCard(); },
```

---

## 3. `animate-fade-in` CSS 클래스 미정의

| 항목 | 내용 |
|---|---|
| **심각도** | 🟢 낮음 |
| **위치** | `app.js` 35번 줄 |
| **현상** | 메인 메뉴 렌더링 시 `animate-fade-in` 클래스를 사용하지만, 해당 CSS 애니메이션이 정의된 스타일시트가 없음 |
| **영향** | 메뉴 전환 시 의도한 페이드인 애니메이션이 작동하지 않음 (기능에는 영향 없음) |
| **해결 방안** | Tailwind `@keyframes` 확장 또는 인라인 `<style>` 태그로 정의 추가 |

---

## 4. `build` / `build:toss` 스크립트 혼동

| 항목 | 내용 |
|---|---|
| **심각도** | 🟡 중간 |
| **위치** | `package.json` 9~10번 줄 |
| **현상** | `build`는 `vite build`만 실행 (웹용 `dist/`만 생성). `.ait` 파일은 `build:toss`에서만 생성됨 |
| **영향** | 배포 시 잘못된 스크립트를 사용하면 `.ait` 파일이 누락될 수 있음 |
| **해결 방안** | `build` 스크립트를 `granite build`로 통합하거나, 스크립트 이름을 명확히 분리 |

```json
"scripts": {
  "dev": "vite",
  "build": "granite build",
  "build:web": "vite build",
  "preview": "vite preview"
}
```

---

## 5. `build:toss` 스크립트 내 존재하지 않는 패키지 참조

| 항목 | 내용 |
|---|---|
| **심각도** | 🟢 낮음 |
| **위치** | `package.json` 10번 줄 |
| **현상** | `npx toss-web-framework build`는 npm에 존재하지 않는 패키지 (404 에러). 현재 `||`로 폴백하여 `npx granite build`가 동작 중 |
| **영향** | 빌드 시 불필요한 404 에러 로그 발생, 빌드 시간 낭비 |
| **해결 방안** | 존재하지 않는 명령어 제거 |

```diff
- "build:toss": "npx toss-web-framework build || npx granite build",
+ "build:toss": "npx granite build",
```

---

## 6. 디자인 에셋 누락 확인 필요

| 항목 | 내용 |
|---|---|
| **심각도** | 🟡 중간 |
| **위치** | `assets/images/` |
| **현상** | `DEPLOYMENT.md`에 명시된 필수 에셋 (`app_logo_600.png`, `app_thumbnail_1932.png`, 스크린샷 3종, 가로형 1종)의 실제 존재 여부 미확인 |
| **영향** | PWA 매니페스트 아이콘 누락, 앱인토스 콘솔 스토어 심사 실패 가능 |
| **해결 방안** | `assets/images/` 디렉토리에 필수 에셋을 모두 준비하고 `vite.config.js` 매니페스트 아이콘 경로와 일치시키기 |

---

## 7. `granite.config.ts` — `icon` 필드 비어 있음

| 항목 | 내용 |
|---|---|
| **심각도** | 🟡 중간 |
| **위치** | `granite.config.ts` 8번 줄 |
| **현상** | `icon: ''` — 앱 아이콘이 설정되지 않음 |
| **영향** | 앱인토스 콘솔에서 아이콘 없이 노출, 심사 거절 가능성 |
| **해결 방안** | 콘솔에 업로드한 아이콘 이미지 URL을 입력 |

---

## 요약

| 심각도 | 건수 |
|---|---|
| 🔴 높음 | 1건 |
| 🟡 중간 | 4건 |
| 🟢 낮음 | 2건 |
| **합계** | **7건** |
