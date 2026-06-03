실행 순서

1. 00_ONE_CLICK_START_AND_VERIFY_8080.bat
   - 8080 포트를 정리하고 서버를 켠 뒤 methodology.html까지 자동으로 확인합니다.
   - 검은색 PowerShell 서버 창은 닫지 마세요.

2. 02_INSTALL_DAILY_UPDATE_6AM_KST.bat
   - 매일 한국 시간 오전 6시 업데이트 기준 작업을 Windows 작업 스케줄러에 등록합니다.

3. 03_UPDATE_NOW_AI_AGENT.bat
   - 지금 즉시 업데이트를 테스트합니다.

4. 05_OPEN_AI_AGENT_REPORT.bat
   - 서버 없이도 AI Agent Report를 직접 파일로 엽니다.

5. 06_SELF_TEST_ALL_PAGES.bat
   - index.html, methodology.html, ai_agent_update_latest.html 등 필수 파일 존재 여부와 서버 응답을 확인합니다.

주소
- Dashboard: http://localhost:8080
- Methodology: http://localhost:8080/methodology.html
- AI Agent Report: http://localhost:8080/ai_agent_update_latest.html

localhost 주소는 서버 창이 켜져 있을 때만 열립니다. 서버 창이 꺼져 있으면 direct file 버튼을 사용하세요.

[v7 Korean Benchmark Menu]
- 00_ONE_CLICK_START_AND_VERIFY_8080.bat 실행 후 상단의 "AI의 한국어 성능 벤치마크" 버튼을 누르세요.
- 직접 주소: http://localhost:8080/#korean
- 새 대화 분기용 문구는 12_NEW_CHAT_PROMPT_KOREAN_BENCHMARK.txt에 들어 있습니다.
