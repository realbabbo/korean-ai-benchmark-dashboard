# AI의 한국어 성능 벤치마크 로컬 대시보드

본 저장소는 원본 공개 저장소 `hollobit/SOTA`를 기반으로 수정한 Windows 로컬 대시보드 패키지입니다.

- 원본 저장소: https://github.com/hollobit/SOTA
- 원본 GitHub Pages 사이트: https://hollobit.github.io/SOTA/
- 원본 프로젝트 설명: LLM benchmark & SOTA
- 원저작권자: Jonathan Jeon
- 원본 라이선스: MIT License
- 수정자: realbabbo
- 수정본 저장소명: korean-ai-benchmark-dashboard

자세한 원 출처와 수정 내역은 `NOTICE.md`를 확인하세요. 원본 MIT License는 `LICENSE` 파일로 함께 보존했습니다.

## 이 수정본의 목적

이 패키지는 원본 SOTA 대시보드를 Windows PC에서 로컬로 실행하면서, “AI의 한국어 성능 벤치마크” 메뉴와 한국 시간 오전 6시 기준 업데이트 흐름을 실험할 수 있도록 구성한 버전입니다.

## 주요 추가 사항

```text
1. “AI의 한국어 성능 벤치마크” 메뉴 추가
2. http://localhost:8080/#korean 직접 접속 지원
3. 한국어 종합 순위, Radar, 리더보드, 벤치마크 체계 화면 추가
4. 한국 시간 오전 6시 기준 자동 업데이트 흐름 추가
5. agent/manual_ingest/verified_scores.csv 기반 검증 점수 수동 반영 구조 추가
6. AhnLab Safe Transaction 환경을 고려한 PowerShell 미사용 실행 구조 적용
```

## 빠른 실행

ZIP 압축을 푼 뒤, 폴더 안에서 아래 파일을 더블클릭합니다.

```text
00_ONE_CLICK_START_AND_VERIFY_8080.bat
```

그다음 브라우저에서 아래 주소로 접속합니다.

```text
http://localhost:8080/#korean
```

## 주요 실행 파일

```text
00_ONE_CLICK_START_AND_VERIFY_8080.bat   로컬 서버 시작 및 기본 확인
01_START_SITE_8080.bat                   로컬 사이트 서버 시작
02_INSTALL_DAILY_UPDATE_6AM_KST.bat      매일 오전 6시 업데이트 예약 등록
03_UPDATE_NOW_AI_AGENT.bat               지금 즉시 Agent 업데이트 실행
04_CHECK_DAILY_UPDATE_STATUS.bat         예약 작업 등록 상태 확인
05_OPEN_AI_AGENT_REPORT.bat              최신 Agent 보고서 열기
06_SELF_TEST_ALL_PAGES.bat               주요 페이지 자가 점검
09_STOP_SERVER_8080.bat                  8080 로컬 서버 종료
11_OPEN_KOREAN_BENCHMARK_MENU.bat        한국어 벤치마크 메뉴 직접 열기
13_OPEN_GITHUB_NEW_REPO_PAGE.bat         GitHub 새 저장소 생성 페이지 열기
14_GIT_INIT_COMMIT_REMOTE_REALBABBO.bat  Git 초기화, 커밋, 원격 저장소 연결 및 push 보조
```

## 폴더 구조

```text
site/
  index.html                         로컬 대시보드
  methodology.html                   방법론 페이지
  ai_agent_update_latest.html        최신 Agent 보고서
  control_panel.html                 제어 패널
  data/dashboard-data.json           화면이 읽는 핵심 데이터
  data/scores.json                   Agent가 내보내는 점수 단위 export
  data/changelog.json                Agent 변경 이력
  data/snapshots.json                일별 snapshot

agent/
  sota_score_agent.py                데이터 수집, 검증, 반영 엔진
  agent_config.json                  업데이트 기준 시간, 검증 정책, 소스 목록
  manual_ingest/verified_scores.csv  수동 검증 점수 입력용 CSV
  state/                             후보, 승인, 거절 결과 JSON
  logs/                              실행 로그
  backups/                           dashboard-data.json 자동 백업

scripts/
  run_server_cmd_safe.bat            PowerShell 미사용 로컬 서버 실행
  check_localhost.py                 localhost 응답 확인
  self_test_pages.py                 주요 페이지 응답 점검
```

## 한국어 벤치마크 화면

한국어 벤치마크 화면은 아래 주소에서 확인합니다.

```text
http://localhost:8080/#korean
```

화면에는 다음 구성이 포함되어 있습니다.

```text
한국어 종합 순위
상위 모델 한국어 역량 Radar
한국어 모델 리더보드
벤치마크 체계
영역별 현재 최고 모델
데이터 수집형 AI Agent 운영 절차
```

현재 한국어 점수는 화면과 Agent 흐름 확인용 seed data입니다. 공식 운영 데이터로 사용하려면 `agent/manual_ingest/verified_scores.csv`에 출처가 검증된 점수를 입력한 뒤 아래 파일을 실행합니다.

```text
03_UPDATE_NOW_AI_AGENT.bat
```

## 수동 검증 점수 입력 형식

`agent/manual_ingest/verified_scores.csv`에서 아래 컬럼을 사용합니다.

```text
model_name,vendor,benchmark_id,benchmark_name,score,lower_better,source_url,source_title,evidence_text,release_date,model_class,country,cost_output,auto_apply
```

중요 원칙은 다음입니다.

```text
1. benchmark_id는 기존 대시보드 benchmark ID와 일치해야 합니다.
2. score는 숫자여야 합니다.
3. source_url은 공식 페이지, 논문, 리더보드, 공개 JSON 등 검증 가능한 URL이어야 합니다.
4. evidence_text에는 해당 점수의 근거가 되는 짧은 문장을 넣습니다.
5. auto_apply가 true이고 confidence threshold를 통과해야 자동 반영됩니다.
```

## 자동 업데이트

매일 오전 6시 한국 시간 기준 업데이트 작업을 등록하려면 아래 파일을 한 번 실행합니다.

```text
02_INSTALL_DAILY_UPDATE_6AM_KST.bat
```

등록 상태는 아래 파일로 확인합니다.

```text
04_CHECK_DAILY_UPDATE_STATUS.bat
```

## AhnLab Safe Transaction 대응

v7.2 이후 패키지는 AhnLab Safe Transaction이 차단하기 쉬운 PowerShell 실행 패턴을 피하기 위해 주요 실행 흐름을 `cmd`, `python`, `schtasks` 중심으로 구성했습니다.

```text
PowerShell ExecutionPolicy Bypass 미사용
Invoke-WebRequest 미사용
.ps1 직접 실행 미사용
```

## GitHub 공개 방법

GitHub 공개 방법은 `GITHUB_PUBLISH_WINDOWS.md`를 확인하세요.

요약하면 다음 저장소 이름을 권장합니다.

```text
https://github.com/realbabbo/korean-ai-benchmark-dashboard
```

브라우저에서 새 저장소 생성 화면을 열려면 아래 파일을 실행할 수 있습니다.

```text
13_OPEN_GITHUB_NEW_REPO_PAGE.bat
```

Git이 설치되어 있고 명령줄 업로드를 원하면 아래 파일을 실행할 수 있습니다.

```text
14_GIT_INIT_COMMIT_REMOTE_REALBABBO.bat
```

단, GitHub 비밀번호를 이 패키지나 채팅창에 입력하지 마세요. GitHub 인증은 GitHub Desktop, GitHub CLI, SSH, personal access token 등 GitHub 공식 인증 흐름을 사용해야 합니다.

## License

This modified package preserves the original MIT License from `hollobit/SOTA`.

See `LICENSE` and `NOTICE.md`.
