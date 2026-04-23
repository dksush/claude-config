# SPEC: Claude 워크플로우 글로벌 재구조화

> 작성일: 2026-04-24

## 1. 핵심 기술 결정

- 플랫폼: macOS, Claude Code CLI
- 언어: TypeScript (Bun), Markdown
- Agent 방식: Claude Code 네이티브 subagent (`~/.claude/agents/*.md`)
- 외부 의존성: 없음 (Serena MCP, oma CLI 미사용)
- 기존 의존성 유지: Bun (hud.ts, keyword-detector.ts)

## 2. 성공 기준

- [ ] 어떤 프로젝트 디렉토리에서 Claude를 열어도
      `~/.claude/agents/` 의 공통 agent가 자동 참조된다
- [ ] fortune-lab에서 작업 시 `.claude/context/domain.md`가
      로드되어 사주 도메인 용어를 별도 설명 없이 이해한다
- [ ] 단순 질의("이 코드 뭐야?")는 agent 라우팅 없이 직접 답한다
- [ ] 기존 HUD, keyword-detector, /recap, /research 등
      현재 동작하는 모든 기능이 재구조화 후에도 그대로 작동한다
- [ ] 새 프로젝트 적용 시 `.claude/context/domain.md` 작성만으로
      충분하다 (추가 설정 불필요)
- [ ] 복잡한 태스크는 keyword-detector(키워드 명시) +
      CLAUDE.md 지시문(문맥 판단) 두 채널로 agent 라우팅된다

## 3. Boundaries

### 항상 해도 되는 것
- `~/.claude/` 내 신규 디렉토리·파일 생성
- `{project}/.claude/context/` 생성 및 MD 파일 작성
- agent/skill MD 파일 신규 작성

### 먼저 물어볼 것 (Ask First)
- `~/.claude/CLAUDE.md` 내용 수정
- `~/.claude/settings.json` 수정
- 기존 `rules/*.md` 파일 내용 변경
- `keyword-detector.ts` 수정 (/feature-dev 트리거 추가 포함)

### 절대 하지 않을 것 (Never)
- 기존 `hooks/`, `hud.ts`, `keyword-detector.ts` 삭제 또는 덮어쓰기
- `settings.json` 의 기존 훅 항목 제거
- Serena MCP / oma CLI 의존성 추가
- 다른 IDE 포맷 (`.codex/`, `.gemini/`) 생성
- 프로젝트 소스 코드 (`src/`) 수정

## 4. 진행 순서

1. **Phase 1 — 글로벌 재구조화**
   - `~/.claude/agents/` — 공통 agent 정의 (frontend, backend, debug, pm, qa)
   - `~/.claude/skills/` — 공통 skill (SKILL.md 경량 인덱스 + resources/)
   - `~/.claude/workflows/` — work.md (멀티 agent 실행 흐름)
   - `~/.claude/CLAUDE.md` — agent 참조 지시문 추가 (확인 후 수정)
   - `keyword-detector.ts` — /feature-dev 트리거 추가 (확인 후 수정)

2. **Phase 2 — fortune-lab context 레이어**
   - `fortune-lab/.claude/context/domain.md` — 사주/궁합 도메인 지식
   - `fortune-lab/.claude/context/data-model.md` — 핵심 DB 스키마 요약
   - `fortune-lab/.claude/context/conventions.md` — 프로젝트 관례

## 5. 열린 질문

- [ ] (없음 — 모든 결정 확정)
