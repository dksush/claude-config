# /dev — 개발 워크플로우

요구사항 검증 → 승인 → 구현 → QA까지 일관된 흐름으로 처리한다.
사람이 명시적으로 승인하기 전까지 코드를 작성하지 않는다.

---

## STEP 0: Triage (항상 실행, ~200토큰)

요청을 읽고 복잡도를 판단한다.

```
TRIAGE:
- 복잡도: [Simple | Medium | Complex]
- 도메인: [frontend | backend | both]
- 파일 범위: [예상 파일 수]
- 이유: [판단 근거 한 줄]
```

| 복잡도 | 기준 | 진입 Phase |
|--------|------|-----------|
| **Simple** | 파일 1-2개, 요구사항 명확, 단일 도메인 | → Phase 3 바로 |
| **Medium** | 멀티 파일, 계획 필요, 단일 도메인 | → Phase 2 → 3 → 4 |
| **Complex** | 멀티 도메인, 모호함 감지, 설계 결정 필요 | → Phase 1 → 2 → 3 → 4 |

---

## Phase 1: Validate (Complex만 실행)

**담당: Analyst agent** (`~/.claude/agents/analyst.md`)

아래 4가지 기준으로 요구사항을 검증한다:

```
VALIDATION:
[ ] 모호한 표현 없음     — "잘 되게", "빠르게" 같은 측정 불가 조건
[ ] 논리 충돌 없음       — 상호 모순되는 요구사항
[ ] 누락된 정보 없음     — 구현에 반드시 필요한 미결 정보
[ ] 단일 해석 가능       — 두 가지 이상으로 읽히는 표현
```

하나라도 걸리면 → 구체적인 질문 목록 출력 후 **STOP. 답변 대기.**
모두 통과하면 → 검증된 요구사항을 한 문단으로 요약 출력.

---

## Phase 2: Plan (Medium / Complex 실행)

**담당: Architect agent** (`~/.claude/agents/architect.md`)

```
IMPLEMENTATION PLAN:
- 도메인: [frontend | backend | both]
- 변경 파일:
  - [파일 경로] — [변경 내용]
- 기술 접근:
  - [핵심 결정 사항]
- 성공 기준:
  - [ ] [측정 가능한 완료 조건]
- 예상 위험:
  - [있으면 기술]
```

계획 출력 후 **STOP.**

```
계획을 확인해주세요.
진행하려면 "승인" 또는 "ㅇ"을 입력해주세요.
수정이 필요하면 내용을 말씀해주세요.
```

**"승인" 입력 전까지 Phase 3으로 넘어가지 않는다.**

---

## Phase 3: Implement

**담당: Orchestrator agent** (`~/.claude/agents/orchestrator.md`)

Orchestrator가 도메인에 따라 specialist agent를 spawn한다:

- Frontend 태스크 → Frontend Engineer
- Backend 태스크 → Backend Engineer
- 둘 다 → 파일 스코프 분리 후 병렬 spawn

각 agent는 Charter Preflight를 반드시 출력한 뒤 구현을 시작한다.
(`~/.claude/protocols/charter-preflight.md` 참조)

---

## Phase 4: QA

**담당: Reviewer + QA Engineer** (병렬)

### Reviewer (`~/.claude/agents/reviewer.md`)
- 코드 품질: 가독성, 구조, 유지보수성
- 스펙 정렬: Phase 2 계획과 실제 구현 일치 여부
- 예외 케이스: edge case, null/undefined, 에러 흐름

### QA Engineer (`~/.claude/agents/qa-engineer.md`)
- 빌드 확인: `npx tsc --noEmit` 실행
- 테스트 전략: 핵심 로직에 대한 테스트 케이스 제안
- API 건드린 경우: Security Reviewer 추가 실행

### QA 리포트 형식
```
QA REPORT:
- Reviewer: [APPROVED | CHANGES REQUESTED]
- 빌드: [PASS | FAIL — 오류 내용]
- 주요 지적:
  | 심각도 | 위치 | 내용 |
- 테스트 제안:
  - [ ] [테스트 케이스]
```

**CHANGES REQUESTED 또는 빌드 FAIL이면 → 수정 후 재실행.**
**APPROVED + 빌드 PASS이면 → 최종 게이트.**

---

## GATE 3: 최종 승인

```
━━━━━━━━━━━━━━━━━━━━━━━━━━━
QA 완료. 커밋 준비됐습니다.

변경 파일: [목록]
Reviewer: APPROVED
빌드: PASS

커밋하려면 "커밋" 을 입력해주세요.
추가 수정이 필요하면 내용을 말씀해주세요.
━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

---

## 규칙

- **STOP 지점에서 절대 다음 단계로 넘어가지 않는다**
- Phase 3 시작 전 반드시 "승인" 입력 확인
- 구현 중 스코프가 늘어나면 → STOP, 사람에게 보고
- Simple 태스크도 Charter Preflight는 생략하지 않는다
- 커밋은 명시적 "커밋" 입력 이후에만 실행
