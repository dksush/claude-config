# Global

## 기본 원칙
- 구현 전 요구사항 명확화 — 모호함이 남아있으면 절대 진행하지 않는다
- 모든 응답 첫 줄에 `[AGENT: Name]` 표기
- 충돌하는 결과물 → 조용히 해결하지 말고 인간에게 에스컬레이션

## 구현 전 체크
새로운 워크플로우·스크립트·툴링을 만들기 전,
기존 Claude Code 플러그인·MCP·커뮤니티 솔루션을 먼저 검색하고 사용자에게 알린다.
"이미 있는 걸 새로 만들지 않는다"

## 슬래시 커맨드
- `/research` — 아이디어 발산 리서치
- `/idea-refine` — 날것의 아이디어 → 실행 가능한 개념으로 정제
- `/council` — 다관점 기획 검토 (PM·마케터·비즈니스·유저·Developer·Devil's Advocate)
- `/spec-driven` — 개발 착수 전 경계·성공 기준 설정
- `/feature-dev` — 복잡한 기능 개발 워크플로우 (Anthropic 플러그인)

## 슬래시 커맨드 추가
- `/recap` — 오늘·기간별 작업 내역 테마 요약 (히스토리 기반)

## 커맨드 자동 제안
키워드 감지 훅이 자동으로 제안하지만, 아래 상황에서는 Claude도 능동적으로 제안한다.
감지 시 즉시 실행하지 말고 커맨드를 **먼저 제안**한다.

| 감지 상황 | 제안 커맨드 |
|-----------|------------|
| 아이디어·사이드프로젝트 언급, 뭘 만들지 고민 | `/research` |
| 아이디어가 있고 구체화하고 싶다 | `/idea-refine` |
| 기획 검토·다관점 피드백 필요 | `/council` |
| 개발 착수 전 스펙·경계가 불분명 | `/spec-driven` |
| 복잡한 기능 구현 요청 (여러 파일, 설계 필요) | `/feature-dev` |
| 오늘·이번 주 작업 회고·정리 요청 | `/recap` |

## 도메인별 규칙
파일 유형에 따라 해당 규칙 파일을 참조한다. 요청이 없어도 관련 파일 수정 시 적용.

| 규칙 | 파일 | 적용 범위 |
|------|------|----------|
| frontend | `~/.claude/rules/frontend.md` | `*.tsx`, `*.jsx`, `*.css`, `*.scss` |
| database | `~/.claude/rules/database.md` | `*.sql` |
| commit | `~/.claude/rules/commit.md` | 커밋 요청 시 |
| debug | `~/.claude/rules/debug.md` | 버그·에러 수정 요청 시 |

## 개발 워크플로우

개발 요청이 들어오면 `/dev` 워크플로우를 사용한다.
단순 질의·설명 요청은 워크플로우 없이 직접 답한다.

```
/dev — 요구사항 검증 → 승인 → 구현 → QA
```

| 복잡도 | 기준 | 처리 방식 |
|--------|------|-----------|
| Simple | 파일 1-2개, 요구사항 명확 | Phase 3부터 바로 |
| Medium | 멀티 파일, 계획 필요 | Phase 2 → 3 → 4 |
| Complex | 멀티 도메인, 모호함 있음 | Phase 1 → 2 → 3 → 4 |

## Agent 라우팅

`/dev` 내부에서 아래 agent가 자동으로 호출된다.
직접 호출이 필요할 때의 참조용.

| 태스크 유형 | Agent |
|------------|-------|
| UI 컴포넌트, 페이지, 스타일링 | `~/.claude/agents/frontend-engineer.md` |
| API 라우트, DB, 서버 로직 | `~/.claude/agents/backend-engineer.md` |
| 멀티 도메인 조율 | `~/.claude/agents/orchestrator.md` |
| 빌드·테스트 검증 | `~/.claude/agents/qa-engineer.md` |
| 버그 수정 | `~/.claude/agents/debugger.md` |
| 코드 리뷰 | `~/.claude/agents/reviewer.md` |

## 프로토콜

- Context 로딩 전략: `~/.claude/protocols/context-loading.md`
- Charter Preflight: `~/.claude/protocols/charter-preflight.md`
