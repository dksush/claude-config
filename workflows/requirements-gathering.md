# Workflow: Requirements Gathering

## Trigger
Activated automatically when a new project or feature request is received.

## 사전 문서 감지

작업 시작 전 아래 순서로 파일을 확인한다.

**`docs/SPEC.md`가 존재하면 (최우선):**
- SPEC.md와 product-brief.md를 모두 읽는다
- Phase 1과 Phase 2를 완전히 스킵하고 Phase 3으로 바로 진입한다
- "SPEC.md를 확인했습니다. 경계 규칙과 성공 기준이 설정되어 있습니다. 설계 단계로 바로 시작합니다." 라고 알린다
- Phase 3 에이전트들은 SPEC.md의 Boundaries를 반드시 준수한다

**`docs/product-brief.md`만 존재하면:**
- 파일을 읽고 기획 맥락을 파악한다
- Phase 1과 Phase 2를 스킵하고 Phase 3으로 바로 진입한다
- "product-brief.md를 확인했습니다. 설계 단계로 바로 시작합니다." 라고 알린다

**둘 다 없으면:**
- 아래 Phase 1부터 순서대로 진행한다

---

## Phase 1 — Problem Definition
**Gate status: [ ] INCOMPLETE**

Ask ALL of the following. Wait for human response after each set.

```
[AGENT: Planner]

Phase 1 — Problem Definition

1. 해결하려는 핵심 문제는 무엇인가?
2. 주요 사용자는 누구인가? (B2B/B2C, 기술 수준, 예상 인원)
3. 예상 규모: 동시 접속자 수, 데이터 볼륨, 서비스 지역

→ 위 3가지 답변 후 Phase 1 완료 확인을 해주세요.
```

**STOP. Do not proceed to Phase 2 until human confirms Phase 1 complete.**

---

## Phase 2 — Technical Constraints
**Prerequisite: Phase 1 COMPLETE**
**Gate status: [ ] INCOMPLETE**

```
[AGENT: Planner]

Phase 2 — Technical Constraints

1. 배포 환경? (Vercel / AWS / 자체 서버 / 미정)
2. 기술 스택 선호? (Next.js / Nuxt / SvelteKit 등)
3. 타협 불가 요구사항? (성능 SLA, 보안 컴플라이언스, 비용 상한)
4. 기존 시스템 연동 여부? (API, DB, 인증 서비스)

→ 위 4가지 답변 후 Phase 2 완료 확인을 해주세요.
```

**STOP. Do not proceed to Phase 3 until human confirms Phase 2 complete.**

---

## Phase 2 완료 직후 — docs/spec.md 생성
**Prerequisite: Phase 2 COMPLETE**

Planner는 수집된 모든 정보를 바탕으로 `docs/spec.md`를 생성한다.
파일이 이미 존재하면 덮어쓰지 않고 변경된 내용만 업데이트한다.

```markdown
# [프로젝트명] — Product Spec

> 마지막 업데이트: [날짜]
> 현재 Phase: [1/2/3]

## 문제 정의
- 핵심 문제:
- 주요 사용자:
- 예상 규모:

## 기술 제약
- 배포 환경:
- 기술 스택:
- 타협 불가 요구사항:
- 기존 시스템 연동:

## 수락 기준 (Analyst 작성 후 채워짐)

## 아키텍처 결정 (Architect 작성 후 채워짐)

## 변경 이력
| 날짜 | 변경 내용 |
|------|---------|
```

---

## Phase 3 — Design & Implementation
**Prerequisite: Phase 1 AND Phase 2 COMPLETE**

Only after both gates pass, dispatch agents in this order:

1. **Analyst** → Phase 2 스펙을 테스트 가능한 수락 기준으로 변환, Definition of Done 생성
   → 완료 후 `docs/spec.md`의 "수락 기준" 섹션 업데이트
2. **Researcher** → context7 + web-search로 레퍼런스 수집 (Analyst와 병렬 가능)
3. **Architect** → 시스템 설계 초안 생성
   → 완료 후 `docs/spec.md`의 "아키텍처 결정" 섹션 업데이트
4. **Designer** → UI/컴포넌트 구조 초안 생성 (Architect와 병렬 가능)
5. **Reviewer** → 설계 검증, 충돌/모호함 감지
6. → **인간 승인 대기** ← 이 지점 전까지 코드 없음
   → 승인 시 `docs/spec.md` 변경 이력에 "설계 승인" 기록
7. **Test Engineer** → Analyst의 수락 기준 기반으로 failing test 먼저 작성
8. **Developer** → failing test를 통과시키는 구현
9. **Reviewer** + **Security Reviewer** → 코드 리뷰 (병렬)
10. → 인간 최종 승인 → GitHub PR → Vercel 배포

---

## spec.md 업데이트 규칙

작업 중 요구사항이 추가/변경되면:
- 기존 내용을 지우지 않는다
- 변경된 내용을 반영하고 변경 이력에 기록한다
- 인간이 명시적으로 요청하지 않은 변경은 먼저 확인한다

```
변경 이력 예시:
| 2026-03-22 | Phase 2 완료 — 초기 스펙 작성 |
| 2026-03-22 | 수락 기준 추가 (Analyst) |
| 2026-03-22 | 아키텍처 결정 추가 (Architect) |
| 2026-03-23 | 공유 기능 요구사항 추가 (사용자 요청) |
```

---

## Phase Status Tracking

```yaml
phase_status:
  phase1: incomplete  # incomplete | complete
  phase2: incomplete  # incomplete | complete
  phase3: blocked     # blocked | ready | in_progress

blockers:
  - ""

spec_file: docs/spec.md  # null이면 아직 미생성
approved_spec: null
```
