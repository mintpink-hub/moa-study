# Moa Study - starter
Upload all files to the root of a GitHub repository. Settings > Pages > Deploy from a branch > main / (root). No build required. This initial version uses native JavaScript, IndexedDB and the browser PDF viewer. PDF rendering on iPad may be limited. No drawing, synchronization, timer or AI yet. Back up before clearing browser data.

V6: TTS, 복습 평가 취소, PDF 페이지별 실행 취소 및 단축키, EPUB/DOCX/TXT/이미지 열람. DOCX는 텍스트만 표시. EPUB 및 WORD는 CDN 연결 필요. Supabase 미연결. 실제 iPad 테스트 필요.

V7: SQL Editor에서 setup.sql 실행 후 설정에서 기존 이메일/비밀번호로 로그인. 학습 화면을 나간 뒤 15초마다 동기화. 동일 항목 충돌 시 중단하며 삭제 동기화는 미지원. 공유 기기는 별도 브라우저 프로필 사용 (로그아웃 후 로컬 자료는 남음). 기존 자료 백업 필수. 실제 서버 및 iPad 검증 필요.

V10: Google OAuth login, existing email login and persistent session. Enable Google provider in Supabase and allow https://mintpink-hub.github.io/moa-study/ as a redirect URL. No SQL changes.

V12.1: 홈 상단 새로고침 버튼 추가. 로컬 저장 후 페이지를 다시 불러옵니다.

V12.2: 교재별 암기장, 기본 접힌 단어 및 페이지 목록, 검색, 교재별 복습. 기존 카드 ID 및 복습 기록 유지.

V12.5: Home shortcuts, independent local planner preferences, preview before adding schedules, note editing and synchronized soft deletion.

V13.7.3: 노트 툴바 상단 고정 보강(타이머 버튼과 겹침 방지, 학습 노트 패널 툴바 고정), 내 교재 삭제(개별/선택 삭제, 기기 간 삭제 동기화, 클라우드 파일 정리). setup.sql 변경 없음.
V13.7.6: 타이머·음악 버튼을 왼쪽 하단 플로팅으로 이동, 교재/폴더 앞뒤 위치 이동(메뉴·드래그), 정렬 번호 제거.

V13.7.6: 좌우 스크롤 버튼 3개(위/홈/아래). 짧게 120px 이동, 450ms 길게 누르면 문서 끝으로 자동 이동.

V13.7.7: 오른쪽에만 위/홈/아래 버튼 배치. 타이머와 음악은 화면 왼쪽 상단 고정.
