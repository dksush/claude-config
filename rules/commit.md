---
description: Git 커밋 메시지 규칙 (Conventional Commits)
---

# 커밋 규칙

## 형식

```
<type>(<scope>): <description>

[optional body]
```

**타입**: `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `style`, `perf`

## 규칙

1. 커밋 전 변경사항 전체 분석
2. description은 72자 이내, 명령형, 소문자, 마침표 없음
3. 도메인이 다른 변경 → 커밋 분리
4. `git add -A` / `git add .` 금지 — 파일명 명시
5. `.env`, 시크릿 파일 커밋 금지
6. 5개 이하 파일, 단일 기능 변경 → 분리하지 않음

## 예시

```
feat(compat): 궁합 결제 실패 재시도 API 추가
fix(og): uuid 기반 OG 이미지 라우트 수정
refactor(auth): 토큰 저장 방식 변경
```
