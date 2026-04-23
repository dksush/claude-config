# claude-config

Claude Code를 위한 글로벌 워크플로우 설정.
에이전트, 스킬, 프로토콜, 워크플로우를 하나의 저장소로 관리한다.

---

## 철학

**역할 전문화** — 하나의 Claude가 모든 것을 하는 대신, 전문화된 agent가 각자의 영역만 담당한다. Frontend Engineer는 UI만, Backend Engineer는 API/DB만.

**토큰 효율** — 두 레이어 skill 구조(SKILL.md 인덱스 + resources/ 상세)로 필요한 컨텍스트만 로드한다. Simple 태스크는 에이전트 파이프라인을 건너뛴다.

**사람이 통제하는 게이트** — 코드 작성 전 승인, 커밋 전 QA 결과 확인. 자동화는 반복 작업에만, 결정은 사람이.

**이식성** — 설정 파일은 Markdown. 어떤 프로젝트에서도 동일한 agent/skill/workflow가 적용된다. 프로젝트별 도메인 지식은 `.claude/context/`에만 추가한다.

---

## 아키텍처

```
~/.claude/
├── CLAUDE.md              # 전역 행동 원칙 + agent 라우팅
├── agents/                # 역할별 specialist
├── skills/                # 역량 명세 (2레이어)
├── protocols/             # 메타 프로토콜
├── workflows/             # 실행 흐름 정의
├── commands/              # 슬래시 커맨드
├── rules/                 # 도메인별 코딩 규칙
├── hooks/                 # 자동 감지 훅
├── hud.ts                 # 터미널 상태바
└── settings.json          # Claude Code 하네스 설정
```

### 레이어 역할

| 레이어 | 역할 | 예시 |
|--------|------|------|
| **Agent** | 역할 페르소나 + 어떤 skill을 쓸지 선언 | `frontend-engineer.md` |
| **Skill** | 재사용 가능한 역량 명세 (인덱스 + 상세) | `skills/frontend/SKILL.md` |
| **Protocol** | Agent가 따르는 메타 규칙 | `charter-preflight.md` |
| **Workflow** | 단계별 실행 흐름 | `workflows/work.md` |
| **Command** | 슬래시 커맨드 진입점 | `commands/dev.md` |
| **Rule** | 파일 유형별 코딩 규칙 | `rules/frontend.md` |

---

## Agent 카탈로그

### 기획 (Planning)
| Agent | 역할 |
|-------|------|
| `planner` | 요구사항 수집, 단계 게이트 관리 |
| `analyst` | 요구사항 → 테스트 가능한 수락 기준 변환 |
| `architect` | 시스템 설계, ADR 작성 |
| `designer` | UI/UX 구조 설계, 컴포넌트 계층 |
| `researcher` | context7 + web-search 기반 레퍼런스 수집 |
| `devil-advocate` | 가정 검증, 리스크 발굴 |

### 구현 (Implementation)
| Agent | 역할 |
|-------|------|
| `orchestrator` | 멀티 도메인 태스크 조율, domain agent 병렬 spawn |
| `frontend-engineer` | Next.js/React UI, Tailwind, shadcn/ui |
| `backend-engineer` | API route, Supabase, 서버 로직 |

### 품질 (Quality)
| Agent | 역할 |
|-------|------|
| `reviewer` | 코드 품질, 스펙 정렬, edge case |
| `security-reviewer` | OWASP Top 10, 취약점 분석 |
| `qa-engineer` | 빌드 확인(tsc), 테스트 전략 |
| `test-engineer` | TDD, failing test 먼저 작성 |
| `debugger` | 재현 → 근본 원인 → 최소 수정 |

---

## 슬래시 커맨드

### 개발 파이프라인
```
/plan   → 요구사항 수집 (무엇을 만들 것인가?)
/dev    → 개발 실행 (검증 → 승인 → 구현 → QA)
```

### 기획 파이프라인
```
/research     → 아이디어 발산 리서치
/idea-refine  → 아이디어 → 실행 가능한 개념
/council      → 6관점 기획 검토 (PM·마케터·비즈니스·유저·개발자·Devil's Advocate)
/spec-driven  → 개발 착수 전 경계·성공 기준 설정
```

### 유틸리티
```
/recap  → 오늘·이번 주 작업 요약
```

---

## /dev 워크플로우 상세

개발 요청이 들어오면 복잡도를 판단해 필요한 단계만 실행한다.

```
STEP 0: Triage (~200토큰)
  Simple  → Phase 3 바로
  Medium  → Phase 2 → 3 → 4
  Complex → Phase 1 → 2 → 3 → 4

Phase 1: Validate   모호함/충돌/누락 검사 → 문제 있으면 STOP
━━━ GATE 1 ━━━
Phase 2: Plan       구현 계획서 출력
━━━ GATE 2: "승인" 입력 ━━━
Phase 3: Implement  Orchestrator → domain agent 병렬 spawn
Phase 4: QA         Reviewer + QA Engineer (tsc + edge case + 테스트 전략)
━━━ GATE 3: "커밋" 입력 ━━━
```

---

## Skill 구조

domain skill은 두 레이어로 나뉜다.

```
skills/frontend/
├── SKILL.md          # 인덱스: 언제 쓰나, 스택, 난이도별 로드 대상
└── resources/
    ├── execution-protocol.md   # 구현 단계
    └── checklist.md            # 제출 전 체크리스트
```

**로딩 전략** (`protocols/context-loading.md`):
- Simple → SKILL.md만
- Medium → + execution-protocol.md
- Complex → + checklist.md

---

## 설치

```bash
# 새 환경에 클론
git clone https://github.com/dksush/claude-config.git ~/.claude

# Bun 필요 (hud.ts, keyword-detector.ts 실행용)
curl -fsSL https://bun.sh/install | bash
```

설치 후 Claude Code를 재시작하면 모든 설정이 자동 적용된다.

---

## 프로젝트별 커스터마이징

글로벌 설정은 건드리지 않고, 프로젝트 루트에 `.claude/context/`만 추가한다.

```
{project}/.claude/context/
├── domain.md         # 도메인 용어, 핵심 개념, 서비스 흐름
├── data-model.md     # DB 스키마, 주요 쿼리 패턴
└── conventions.md    # 라우트 구조, 파일 네이밍, 환경 변수
```

agent가 태스크를 받으면 이 파일들을 로드해 도메인 지식 없이도 컨텍스트를 이해한다.

### 예시: fortune-lab (사주/궁합 서비스)

```
fortune-lab/.claude/context/
├── domain.md       # 천간·지지·오행·용신 등 사주 용어
├── data-model.md   # fortunes, compat_fortunes 테이블 스키마
└── conventions.md  # /result/[uuid] 라우트 구조, Toss 결제 흐름
```

---

## 확장하기

### 새 Agent 추가

```markdown
# Agent: [이름]
## Model
Tier: Standard | Heavyweight | Lightweight

## Persona
[한 줄 페르소나]

## Responsibilities
- ...

## Charter Preflight (MANDATORY)
[코드 작성 agent라면 필수]

## When to Invoke
[언제 쓰고, 언제 쓰지 말아야 하는지]

## Rules
- ...
```

### 새 Skill 추가

```
skills/{name}/
├── SKILL.md          # 300토큰 이하 인덱스
└── resources/
    ├── execution-protocol.md
    └── checklist.md
```

SKILL.md에 "Difficulty → Resources" 매핑을 반드시 포함한다.

### 새 커맨드 추가

`commands/{name}.md` 생성 → `/name`으로 즉시 사용 가능.

---

## 프로토콜

### Charter Preflight
모든 구현 agent는 코드 작성 전 이 블록을 출력한다:
```
CHARTER_CHECK:
- Task domain: [frontend | backend | debug]
- Scope: [건드릴 파일 목록]
- Must NOT do: [범위 밖 3가지]
- Success criteria: [측정 가능한 완료 조건]
```

스코프를 벗어나는 파일 수정이 필요해지면 STOP하고 사람에게 보고한다.

---

## 관련 링크

- [Claude Code 공식 문서](https://docs.anthropic.com/claude-code)
- [oh-my-agent](https://github.com/first-fluke/oh-my-agent) — 이 설정의 구조적 영감
