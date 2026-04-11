# Model Configuration
# 모델이 업데이트되면 이 파일만 수정한다.
# 에이전트 파일들은 아래 티어명을 참조한다.

## Tier Map

| Tier | Current Model | Use Case |
|------|--------------|----------|
| **Heavyweight** | claude-opus-4-6 | 복잡한 판단, 모호함 감지, 아키텍처 결정 |
| **Standard** | claude-sonnet-4-6 | 일반 구현, 리뷰, 설계 |
| **Lightweight** | claude-haiku-4-5-20251001 | 빠른 정보 수집, 단순 검색 |

## Agent → Tier Mapping

| Agent | Tier | Rationale |
|-------|------|-----------|
| Planner | Heavyweight | 요구사항 모호함 감지 — 판단 집약적 |
| Analyst | Heavyweight | 수락 기준 추출 — 판단 집약적 |
| Architect | Heavyweight | 아키텍처 트레이드오프 — 판단 집약적 |
| Designer | Standard | UI 설계 및 컴포넌트 구조 |
| Test Engineer | Standard | 테스트 전략 및 작성 |
| Developer | Standard | 구현 (복잡한 다중 시스템 변경 시 Heavyweight 고려) |
| Reviewer | Standard | 코드 품질 검증 |
| Security Reviewer | Standard | OWASP 패턴 분석 |
| Debugger | Standard | 근본 원인 분석 |
| Researcher | Lightweight | 정보 검색 — 판단 불필요 |

## Update Checklist
새 모델 출시 시:
- [ ] 위 Tier Map에서 해당 티어의 Current Model 업데이트
- [ ] 변경 이유 및 날짜 아래 Changelog에 기록
- [ ] 에이전트 파일은 수정 불필요

## Changelog
| Date | Tier | From | To | Reason |
|------|------|------|----|--------|
| 2026-03-22 | All | — | Initial setup | 초기 구성 |
