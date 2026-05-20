# 이슈 리포트

## 제목
앱 업로드 시 "인앱 광고 2.0 ver2(통합 SDK)" 경고 및 빌더/패키지 불일치 경고 발생

## 요약
배포용 .ait 파일을 업로드할 때 플랫폼에서 광고 SDK(인앱 광고 2.0 ver2) 통합 요구 및 런타임/빌더 버전 불일치 경고가 발생했습니다. 로컬에서 빌드 시 `package.json`의 스크립트와 의존성을 수정하여 .ait 파일은 생성되었으나, peer dependency 경고와 보안 취약점이 보고되었습니다.

## 재현 절차
1. 원본 프로젝트에서 `npm run build:toss` 실행
2. npm이 `toss-web-framework`를 조회하며 404 에러 발생
3. `package.json`의 `build:toss` 스크립트 및 `@apps-in-toss/web-framework` 버전 수정
4. `npm install` 실행(추가로 postinstall로 최신 web-framework 설치 시도)
5. `npm run build:toss` 재실행 → .ait 파일 생성

## 실행 로그(요약)
- npm error 404: `toss-web-framework` 패키지 없음
- `granite build`는 웹 프로젝트에서 더 이상 지원되지 않음
- `npm install` 시 peer dependency 충돌 다수(react/react-native 관련)
- 취약점: 26개(1 critical 포함)
- 빌드 완료 및 .ait 생성: deploymentId `019e450a-6c8d-77c9-a921-0b884a651443`

## 로컬에서 수행한 조치
- `package.json` 수정 내역:
  - `build:toss` 스크립트: `npx @apps-in-toss/web-framework build || npx ait build`
  - `postinstall` 스크립트 추가: `npm install @apps-in-toss/web-framework@latest --save`
  - `@apps-in-toss/web-framework` 의존성 버전 상향
- `npm install` 실행: 의존성 설치 및 postinstall 실행
- `npm run build:toss` 실행: 빌드 성공, .ait 생성

## 원인(추정)
- 플랫폼에서 요구하는 통합 광고 SDK 또는 런타임/프레임워크 최소 버전보다 프로젝트의 web-framework 버전 또는 배포 메타데이터가 낮음
- `toss-web-framework`는 퍼블릭 npm 패키지가 아니거나 패키지명이 변경되어 404 발생
- 일부 서브 패키지의 peer dependency가 프로젝트의 React/React-Native 버전과 충돌

## 영향
- .ait 파일은 생성되었으나 플랫폼 업로드 시 광고 SDK 관련 경고가 남아 있을 가능성 있음
- peer dependency 경고 및 취약점은 런타임/보안 문제로 이어질 수 있음

## 권장 조치
1. 플랫폼(앱스 인 토스) 문서에서 요구하는 최소 `@apps-in-toss/web-framework` 버전 및 광고 SDK(인앱 광고 2.0 ver2) 통합 가이드 확인
2. `.ait` 또는 배포 메타데이터에 엔진/프레임워크 버전 명시 및 필요 시 상향
3. React/React-Native 버전과 peer dependency 충돌 해결 계획 수립(필요 시 단계적 업그레이드)
4. 보안 취약점 대응: `npm audit fix` 실행 후 영향 분석, 필요 시 `npm audit fix --force` 사용 전 검토
5. 플랫폼에서 요구하는 광고 SDK 초기화 코드·권한·설정(매니페스트 등)을 코드베이스에 반영

## 관련 파일 및 명령
- 수정된 파일: `package.json`
- 주요 명령:
  - `npm install`
  - `npm run build:toss`

## 다음 단계
- 플랫폼에서 제공한 업로드 경고 원문 확보(광고 SDK 관련 세부 항목 확인)
- `@apps-in-toss/web-framework`의 변경 로그/릴리스 노트 확인하여 광고 SDK 통합 관련 변경점 파악
- 필요 시 코드 수정(광고 SDK 초기화 등) 및 재빌드/재업로드

---
작성자: 자동 생성
날짜: 2026-05-20
