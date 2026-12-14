# facwa Project Notes

- type: digital-archives

## Rules

- **work-log.md 필수 작성**: 모든 작업(코드 수정, 배포, 데이터 변경 등)을 수행한 후 반드시 `work-log.md`에 기록한다. 형식은 기존 항목을 따른다(작업일시, 작업자, 변경 내용, 결과).

- Target folder: /Users/woonjjang/Google Drive/공유 드라이브/IPWS/
- Items folder: /Users/woonjjang/ai/archivej/facwa/content/items
- Owner requests: `/Users/woonjjang/Google Drive/공유 드라이브/IPWS/수정요청사항.docx`
- 반영 방식: 동기화/복사로 직접 입력하지 않고 `archivej` 별도 모듈을 통해 변환 후 반영한다.
- 객체 파일이 있는 경우: archivej 변환 모듈이 Markdown(`.md`)으로 생성하여 items 폴더로 이동한다.

- Project: facwa Hugo site.

## 작업 시작 규칙 (2026-12-14 woonjjang)

- **최신 commit 맞추기**: 작업을 시작할 때 `git fetch origin` 후 원격 최신 상태로 맞춘다 (`git pull` — 충돌·분기 시 작업하지 말고 소유자 보고). 구버전 위에서 작업하지 않는다.
- **최신 open 이슈 확인·보고**: 최근 열린 이슈를 확인해 보고한다 — `gh issue list -R <repo> --state open --limit 10`. 관련 이슈가 있으면 그 이슈 단위로 작업한다.
