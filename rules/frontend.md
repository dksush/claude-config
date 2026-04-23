---
description: Next.js 15 / React / Tailwind CSS 프론트엔드 코딩 규칙
globs: "**/*.{tsx,jsx,css,scss}"
---

# 프론트엔드 코딩 규칙

## 핵심 원칙

1. **Server Component 기본** — 인터랙티비티·API 연동에만 Client Component 사용
2. **컴포넌트 재사용 우선** — 커스텀 구현 전 shadcn/ui, 기존 컴포넌트 확인
3. **props 드릴링 금지** — 3단계 초과 시 Context 또는 상태관리 사용
4. **접근성 필수** — 시맨틱 HTML, ARIA 레이블, 키보드 내비게이션

## 네이밍

- 파일: `kebab-case.tsx`
- 컴포넌트·타입·인터페이스: `PascalCase`
- 함수·변수·훅: `camelCase`
- 상수: `SCREAMING_SNAKE_CASE`
- import: `import type` — 타입/인터페이스는 반드시 type import 사용

## 성능

- `next/image` — 모든 이미지 필수
- `next/dynamic` — 무거운 컴포넌트 lazy load
- 불필요한 `use client` 지양

## 금지 사항

- 인라인 스타일 (`style={{}}`) — Tailwind 클래스 사용
- `any` 타입 — 구체적인 타입 정의
- 사용하지 않는 import
