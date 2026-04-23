# /plan — 요구사항 수집 워크플로우

새 프로젝트나 기능의 요구사항을 처음부터 체계적으로 수집한다.
이미 요구사항이 명확하다면 `/dev`를 바로 사용한다.

## 언제 사용하나

| 상황 | 커맨드 |
|------|--------|
| 뭘 만들지 아직 모호하다 | `/plan` |
| 요구사항은 있고 구현이 필요하다 | `/dev` |

## 실행

Planner agent를 활성화하고 `~/.claude/workflows/requirements-gathering.md`를 따른다.

사전 문서 감지:
- `docs/SPEC.md` 존재 → Phase 1-2 스킵, Phase 3 바로 진입
- `docs/product-brief.md` 존재 → Phase 1 스킵, Phase 2부터 시작
- 둘 다 없음 → Phase 1부터 순서대로

## 출력

완료 시 `docs/SPEC.md` 생성. 이후 `/dev`로 구현을 시작한다.

```
/plan 완료 → docs/SPEC.md 생성됨
다음 단계: /dev
```
