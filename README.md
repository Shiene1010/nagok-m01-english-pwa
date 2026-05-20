# nagok-m01-english-pwa

간단 소개
- Nakok Middle School 영어 PWA (Apps in Toss용)
- Vite + `@apps-in-toss/web-framework` 기반으로 빌드되어 `.ait` 배포 아티팩트를 생성합니다.

시스템 요구사항
- Node.js 18 이상 권장
- npm

설치
```bash
npm install
```

개발
- 로컬 개발 서버 실행:
```bash
npm run dev
```

빌드
- 일반 웹 빌드 (Vite):
```bash
npm run build
```
- Toss 배포용 `.ait` 빌드 (스크립트가 로컬 `@apps-in-toss/web-framework` 빌더를 우선 사용하고, 실패 시 `ait build`로 대체):
```bash
npm run build:toss
```

주의 및 트러블슈팅
- 업로드 시 "인앱 광고 2.0 ver2(통합 SDK)" 경고가 발생하면 플랫폼(앱스 인 토스)의 광고 SDK 통합 가이드와 요구 최소 버전을 확인하세요. 필요한 경우 `@apps-in-toss/web-framework` 버전을 상향하고 광고 초기화 코드/매니페스트 설정을 반영해야 합니다.
- `build:toss` 스크립트 변경점:
  - 기존 `toss-web-framework` 패키지 호출 대신 `npx @apps-in-toss/web-framework build || npx ait build` 사용
  - `postinstall` 스크립트로 설치 시 최신 `@apps-in-toss/web-framework`를 자동 설치하도록 설정되어 있을 수 있습니다.
- 의존성 설치 중 peer dependency 경고 또는 취약점이 보고될 수 있습니다. 권장 조치:
  - `npm audit` / `npm audit fix` 실행
  - 심각한 변경이 예상되는 경우 `npm audit fix --force` 사용 전 영향 검토
  - React / React-Native 관련 peer dependency 충돌이 있는지 확인하고 필요 시 버전 조정

로그 및 이슈
- 상세 이슈 리포트는 `doc/ISSUE_REPORT.md`에 작성되어 있습니다.

추가 도움
- 업로드 시 받은 플랫폼 경고(원문)를 붙여넣어 주시면, 경고 원인 분석과 필요한 코드/설정 변경을 구체적으로 제안하겠습니다.

