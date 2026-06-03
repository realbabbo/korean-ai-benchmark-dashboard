# SOTA Benchmark Data Collection AI Agent

## 핵심 명령

```powershell
python agent\sota_score_agent.py run --apply
python agent\sota_score_agent.py validate --no-apply
```

## 기본 정책

정책은 `agent/agent_config.json`의 `review_policy`에서 관리합니다.

- `auto_apply_verified`: 검증 통과 후보를 자동 반영할지 여부
- `auto_apply_min_confidence`: 자동 반영 최소 confidence
- `allow_new_models`: 새 모델 자동 추가 여부
- `allow_new_benchmarks`: 새 벤치마크 자동 추가 여부, 기본 false
- `require_source_url`: 출처 URL 필수 여부
- `require_evidence_hash`: 근거 hash 필수 여부

## Source type

### dashboard_json_probe

공개 대시보드 JSON 후보 URL을 순차적으로 확인합니다.
`models`, `benchmarks`, `scores` 구조를 인식하면 후보 점수로 변환합니다.

### local_csv

`agent/manual_ingest/verified_scores.csv`의 사람이 검증한 행을 읽습니다.

### json_endpoint

공식 JSON API용 템플릿입니다. `rows_path`와 `field_map`을 설정합니다.

### html_table

공식 HTML 리더보드 표용 템플릿입니다. 표 헤더 alias를 통해 model, score 컬럼을 찾습니다.

## 산출물

- `agent/state/candidate_scores.json`: 수집된 전체 후보
- `agent/state/accepted_scores.json`: 검증 통과 후보
- `agent/state/rejected_scores.json`: 거절 후보와 이유
- `site/data/scores.json`: 점수 단위 export
- `site/data/changelog.json`: 적용 변경 이력
- `site/data/snapshots.json`: 일별 snapshot
- `site/ai_agent_update_latest.html`: 사용자 확인용 HTML 보고서
