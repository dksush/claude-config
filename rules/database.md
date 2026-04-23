---
description: Supabase / PostgreSQL 데이터베이스 스키마·마이그레이션·쿼리 규칙
globs: "**/*.{sql}"
---

# 데이터베이스 규칙

## 마이그레이션

1. **파일명 형식** — `{번호}_{설명}.sql` (예: `010_add_payment_table.sql`)
2. **되돌릴 수 없는 변경** — `DROP`, `ALTER ... DROP COLUMN` 전 반드시 확인
3. **RLS 정책** — 새 테이블 생성 시 Row Level Security 정책 함께 작성
4. **인덱스** — 외래 키, 자주 조회되는 컬럼에 인덱스 추가

## 네이밍

- 테이블: `snake_case`, 복수형 (예: `compat_results`)
- 컬럼: `snake_case`
- 인덱스: `idx_{테이블}_{컬럼}` (예: `idx_compat_results_uuid`)
- 외래 키: `fk_{테이블}_{참조테이블}` (예: `fk_results_users`)

## Supabase 특이사항

- `auth.uid()` — RLS에서 사용자 ID 참조 시 사용
- `uuid_generate_v4()` 대신 `gen_random_uuid()` 사용 (PG 13+)
- `created_at DEFAULT now()` — 모든 테이블에 필수

## 금지 사항

- 프로덕션에서 직접 `DELETE FROM` 실행 — 소프트 삭제 또는 확인 후 처리
- 인덱스 없는 외래 키
- nullable이 아닌 컬럼에 기본값 없이 추가 (기존 데이터 마이그레이션 실패)
