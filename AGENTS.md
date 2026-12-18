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

## Cloudflare 배포 규칙 (2026-12-17, facwa #11)

- **CLI 단일 경로는 `cf`** — wrangler는 삭제됨 (archivej #74). 인증은 `CLOUDFLARE_API_TOKEN`(`~/.cloudflare.env` 자동 로드)이며, 배포 전 `cf auth whoami`로 생존을 확인한다.
- **프로덕션**: CF 프로젝트 `facwa`(git 연동 · production branch `main`) — `main` push가 서버사이드 빌드로 자동 배포된다. `cf pages deployments create facwa --branch main`으로 수동 발동할 수 있고, 실행 후 `cf pages deployments list --project-name facwa --env production`에서 build·deploy `success`와 라이브 200을 확인한다.
- **스모크·검증 배포는 production에 절대 금지**: 검증용 파일을 `facwa` 프로젝트에 올리면 `facwa.kr`이 그대로 교체된다 (2026-12-15 사고 — 본 이슈). 검증은 아래만 사용한다:
  - preview 브랜치 push (`main`이 아닌 분기 — 프로젝트 `preview_deployment_setting: all`로 `*.pages.dev` preview URL 발급), 또는
  - 별도 preview 프로젝트 (`cf pages project create`로 신규 프로젝트명).
- **배포 전 `<project>`·`--branch` 2회 확인** — 프로젝트명 실수의 여지가 없다는 가정을 두지 않는다.
- 사고 이력·복구 경로 상세: [#11](https://github.com/text-consulting-group/facwa/issues/11).

- **HUGO_VERSION은 `wrangler.jsonc` `vars`에 둔다** (2026-12-18): CF는 git 배포 시 배포 env를 `wrangler.jsonc`의 `vars`로 동기화한다 — API(`cf pages edit`)로만 설정한 `HUGO_VERSION`은 다음 배포 때 지워진다(실증). 현재 `vars.HUGO_VERSION = "0.172.2"` — 로컬·CF·`--panicOnWarning` 게이트를 0.172.2로 통일한다(`hugo.Data` API는 0.156+, `.Site.Data`는 0.172에서 제거됨).
- **검증 게이트**: `hugo --minify --panicOnWarning` EXIT 0 (deprecation WARN 0건). 로컬 시스템 hugo 0.172.2와 동일.

