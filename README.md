# claude-config

> Personal Claude Code configuration — role-based agents, structured workflows, and token-efficient skills.

[![License](https://img.shields.io/github/license/dksush/claude-config)](./LICENSE)
[![Last Updated](https://img.shields.io/github/last-commit/dksush/claude-config?label=updated)](https://github.com/dksush/claude-config/commits/main)

---

Instead of one Claude doing everything, this config splits work across **specialized agents** that know their domain deeply and stay in their lane. A structured `/dev` workflow handles the full cycle — requirements validation, approval gates, implementation, and QA — without losing track of scope or quality.

```bash
git clone https://github.com/dksush/claude-config.git ~/.claude
```

---

## How It Works

Type a development request. Claude picks up the right workflow automatically.

```
You: "결제 실패 시 재시도 버튼 추가해줘"

→ Triage: Simple (단일 컴포넌트)
→ Charter Preflight: 스코프 선언
→ Frontend Engineer: PaymentButton 수정
→ Reviewer + QA: 코드 품질 + tsc 빌드 확인
→ GATE: "커밋" 입력 시 완료
```

```
You: "소셜 로그인 기능 추가해줘"

→ Triage: Complex (frontend + backend + DB)
→ Analyst: 요구사항 검증 (모호함 / 충돌 / 누락)
→ GATE 1: 요구사항 확인
→ Architect: 구현 계획서
→ GATE 2: "승인" 입력
→ Orchestrator: Frontend + Backend 병렬 실행
→ Reviewer + QA Engineer + Security Reviewer
→ GATE 3: "커밋" 입력
```

---

## Architecture

```mermaid
flowchart TD
    subgraph Workflows["Workflows (Commands)"]
        plan["/plan"]
        dev["/dev"]
        research["/research · /council · /spec-driven"]
    end

    subgraph Orchestration
        orch["orchestrator"]
        planner["planner · analyst · architect"]
    end

    subgraph Domain["Domain Agents"]
        fe["frontend-engineer"]
        be["backend-engineer"]
    end

    subgraph Quality
        rev["reviewer"]
        qa["qa-engineer"]
        sec["security-reviewer"]
        dbg["debugger"]
    end

    plan --> planner
    dev -->|Complex| planner
    dev -->|Medium / Simple| orch
    orch --> fe & be
    fe & be --> rev & qa
    sec -.->|API / auth touched| qa
```

### /dev Workflow

```mermaid
flowchart LR
    Input([요청]) --> T{Triage}

    T -->|Simple| I
    T -->|Medium| P
    T -->|Complex| V

    V["Phase 1\nValidate\n— Analyst"] --> G1{Gate 1}
    G1 --> P["Phase 2\nPlan\n— Architect"]
    P --> G2{Gate 2\n승인}
    G2 --> I["Phase 3\nImplement\n— Orchestrator"]
    I --> Q["Phase 4\nQA\n— Reviewer + QA"]
    Q --> G3{Gate 3\n커밋}
    G3 --> Done([완료])
```

---

## Commands

| Command | When to use |
|---------|-------------|
| `/dev` | 개발 요청 — 검증부터 QA까지 |
| `/plan` | 요구사항이 불분명할 때 처음부터 수집 |
| `/research` | 아이디어 발산, 기술 리서치 |
| `/idea-refine` | 날것의 아이디어 → 실행 가능한 개념 |
| `/council` | 6관점 기획 검토 (PM · 마케터 · 비즈니스 · 유저 · 개발자 · Devil's Advocate) |
| `/spec-driven` | 개발 전 경계·성공 기준 설정 |
| `/recap` | 오늘 / 이번 주 작업 요약 |

---

## Agents

### Planning
| Agent | Role |
|-------|------|
| `planner` | 요구사항 수집, 단계 게이트 관리 |
| `analyst` | 요구사항 → 테스트 가능한 수락 기준 |
| `architect` | 시스템 설계, ADR 작성 |
| `designer` | UI/UX 구조, 컴포넌트 계층 |
| `researcher` | context7 + web-search 레퍼런스 수집 |
| `devil-advocate` | 가정 검증, 리스크 발굴 |

### Implementation
| Agent | Role |
|-------|------|
| `orchestrator` | 멀티 도메인 태스크 조율, 병렬 spawn |
| `frontend-engineer` | Next.js · React · Tailwind · shadcn/ui |
| `backend-engineer` | API routes · Supabase · 서버 로직 |

### Quality
| Agent | Role |
|-------|------|
| `reviewer` | 코드 품질, 스펙 정렬, edge case |
| `qa-engineer` | `tsc --noEmit` 빌드 확인, 테스트 전략 |
| `security-reviewer` | OWASP Top 10, 취약점 분석 |
| `test-engineer` | TDD, failing test 먼저 작성 |
| `debugger` | 재현 → 근본 원인 → 최소 수정 |

---

## Principles

**Role specialization** — Each agent owns one domain and refuses to cross boundaries. Charter Preflight enforces this before any code is written.

**Token efficiency** — Skills use a two-layer design: a lightweight `SKILL.md` index always loaded, and `resources/` loaded only when complexity demands it. Simple tasks skip the pipeline entirely.

**Human gates** — Three explicit checkpoints in `/dev`: requirements confirmed, plan approved, QA passed. Automation handles repetition; decisions stay with the human.

**Portability** — Everything is Markdown. Clone to `~/.claude` on any machine and it works. Project-specific knowledge lives in `.claude/context/`, never polluting the global config.

---

## Directory Structure

```
~/.claude/
├── CLAUDE.md              # 전역 행동 원칙 + agent 라우팅
│
├── agents/                # 역할별 specialist (13개)
│   ├── orchestrator.md
│   ├── frontend-engineer.md
│   ├── backend-engineer.md
│   └── ...
│
├── skills/                # 역량 명세 — 2레이어 구조
│   ├── frontend/
│   │   ├── SKILL.md           ← 항상 로드 (인덱스)
│   │   └── resources/         ← 필요할 때만 로드
│   ├── backend/
│   └── context7.md · github.md · vercel.md · web-search.md
│
├── protocols/             # 메타 규칙
│   ├── charter-preflight.md
│   └── context-loading.md
│
├── workflows/             # 실행 흐름 정의
│   ├── work.md
│   └── requirements-gathering.md
│
├── commands/              # 슬래시 커맨드
│   ├── dev.md · plan.md · research.md
│   ├── council.md · spec-driven.md · recap.md
│   └── idea-refine.md
│
├── rules/                 # 도메인별 코딩 규칙
│   ├── frontend.md · database.md
│   ├── commit.md · debug.md
│
├── hooks/
│   └── keyword-detector.ts    ← 키워드 감지 → 커맨드 자동 제안
│
├── hud.ts                 # 터미널 상태바
└── settings.json          # Claude Code 하네스 설정
```

---

## Installation

```bash
# 1. Clone
git clone https://github.com/dksush/claude-config.git ~/.claude

# 2. Install Bun (hud + hooks 실행용)
curl -fsSL https://bun.sh/install | bash

# 3. Restart Claude Code
```

---

## Per-Project Customization

Global config는 건드리지 않는다. 프로젝트 루트에 세 파일만 추가한다.

```
{project}/.claude/context/
├── domain.md         # 도메인 용어, 핵심 개념, 서비스 흐름
├── data-model.md     # DB 스키마, 쿼리 패턴
└── conventions.md    # 라우트 구조, 파일 네이밍, 환경 변수
```

Agents는 태스크 시작 시 이 파일들을 로드해 도메인 지식을 자동으로 파악한다.

---

## Extending

**New agent** — `~/.claude/agents/{name}.md` 생성. Charter Preflight 포함 필수.

**New skill** — `~/.claude/skills/{name}/SKILL.md` + `resources/` 생성. SKILL.md는 300토큰 이하 유지.

**New command** — `~/.claude/commands/{name}.md` 생성 → `/name` 즉시 사용 가능.

---

## Credits

Structurally inspired by [oh-my-agent](https://github.com/first-fluke/oh-my-agent).
