## 2026-12-29 KST — summary.md 고객 발송 (facwa #18)

- `summary.md`(기준일 2026-12-29, 완료 12·진행 0·잔여 2)를 Cloudflare Email(`plans/customers/issue-summary-cf/send-summary-cf.py`, `cf email-sending`)로 HTML 발송.
- 수신: `woonjjang@ictact.kr` · `kangsh@skhu.ac.kr` · `suneulhae@gmail.com` (3인 수신자별 개별 발송 — 전원 성공 EXIT 0) · 발신: `ArchiveJ Summary <summary-archivej@tcgc.uk>` · 제목: `평화월딩영상아카이브 — 진행 요약`(h1 자동).
- 마지막 수신자 `message_id: <i7HWvL26eJrwpPFdhm9n7YA9aknPr54es2Du@tcgc.uk>` · `queued` · bounces/suppressed 0. 사전 `DRY_RUN=1` 검증. summary.md 발송 상태 줄 '발송 완료'로 갱신.
- (정정) 최초 close 코멘트의 2번 조건은 assertion 실패로 미반영 상태였음 — 본 커밋으로 summary 발송 줄·work-log 기록 보완.

## 2026-12-29 KST — summary.md 2026-12-29 갱신 (facwa #17)

- 소유자 지시로 `summary.md` 최신화: 기준일 2026-11-27 → 2026-12-29. TCG-LETTER 연말 인사로 갱신. work-log(12-21~27) 기준 완료 4건 추가 — 검색·색인 품질 정비(description_status·JSON-LD 1,769쪽·canonical·플레이스홀더 제거) · inquiry 페이지·기능 완전 삭제 · AI 친화 발견 체계(외부 스캔 8항목 pass) · 구 주소 별칭 4건 301·데모 페이지(/library/) 정리. 완료 8→12 · 진행 0 · 잔여 1→2(편집 판단 + 소유자 확인 항목: 재색인·GSC 리포트·robots 정책). 발송 상태는 "2026-12-29 갱신분 — 미발송"으로 표기(직전 고객 발송 2026-11-27).

## 2026-12-27 22:58 KST — `inquiry` 페이지·API 완전 삭제 및 검색·sitemap.xml·llms.txt 제거 (facwa #10)

- **요청**: `https://github.com/text-consulting-group/facwa/issues/10 에 inquiry 페이지는 완전히 삭제, 검색 및 sitemap.xml 에서도 제거해주세요.`
- **삭제·수정 내역**:
  - 삭제: `content/inquiry.md`, `content/inquiry.en.md`, `layouts/_default/inquiry.html`, `static/js/inquiry.js`, `functions/api/inquiry.js`, `static/.well-known/api-catalog`
  - 참조 정리: `static/llms.txt`(`- [문의](/inquiry)` 제거), `static/auth.md`(`inquiry endpoint` 문구 제거), `dummy.md`, `assets/style.css`(`.facwa-inquiry-*`·`.facwa-upload-*` 규칙 제거)
- **검증**: `hugo --minify --panicOnWarning` EXIT 0 확인, 빌드 산출물에서 `/inquiry/`·`/en/inquiry/` 미생성 및 `sitemap.xml`·`search` 0건 검증.

---
## 2026-12-27 22:40 KST — 타임아웃 잔여 3종 수정·배포 (facwa #10 · plans #350,#351,#357,#358,#359)

- **접수**: plans bug 이슈 5건(이메일 접수 failed/timeout 자동 등록) 일괄 검증·해소 요청. 타임아웃 3건의 미완 항목을 이어서 처리.
- **#357 `/inquiry/` ko·en 충돌 해소**: `content/inquiry.en.md`의 `url: /inquiry/`가 ko와 동일 경로를 덮어써 `/en/inquiry/` 404·양쪽 sitemap 중복 등록이 발생 → en을 `url: /en/inquiry/`로 수정, `layouts/_default/inquiry.html` 내비 링크를 `relLangURL`·`.RelPermalink`로 언어 대응.
- **#358 pagination canonical 해소**: `page/2+` 110~441건의 canonical이 부모를 가리킴 → `seo/hreflang.html`에서 list 계열 `.Paginator.PageNumber > 1` 시 셀프 canonical 출력. 페이지 크기 일관화(`config.yml` `pagerSize: 20`, `item-list-sections.html`의 하드코딩 `20` 제거)로 head·body Paginator 충돌 방지.
- **#359 플레이스홀더 잔재 반영**: OG `article:tag` 플레이스홀더 필터, 태그 칩·용어 인덱스 플레이스홀더 제외, 플레이스홀더 용어 페이지(`unknown`/`해당없음` 5 taxonomy) `sitemap.disable` + term `noindex`, ROTC 2건 `description_status` 보강 — 타임아웃 세션 미커밋분을 검증 후 커밋.
- **검증**: `PATH="$PWD/node_modules/.bin:$PATH" hugo --minify --panicOnWarning` **EXIT 0** (WARN 0) · 빌드 산출 `/inquiry/`·`/en/inquiry/` 분리·sitemap 각각 등록 · `page/2+` 셀프 canonical 441/441(오류 0) · placeholder `article:tag` 0건 · placeholder 용어 페이지 noindex·sitemap 제외.

---
## 2026-12-27 KST — GSC 색인 개선 4종 후속 점검·보완 (facwa #10, req-20261227-163353-c8be27)

- **접수**: 소유자 메일로 archivej-vm에서 #10 잔여 항목 후속 점검·처리 지시.
- **라이브 메타 재검증**: `/items/157/`·`/items/887/` meta·OG·Twitter 설명이 `description_status` 본문으로 정상 출력. 단 **`itemprop=description`에 플레이스홀더(`숏리스트`/`해당없음`) 잔존** 확인 — 원인은 `layouts/_default/baseof.html`의 `_internal/schema.html`(.Description = frontmatter `description` 플레이스홀더).
- **SEO 잔여 수정**: `_internal/schema.html` 호출 제거 → 신규 `layouts/partials/seo/schema.html`로 페이지 JSON-LD(`VideoObject`/`ImageObject`/`CreativeWork`, name·description·date·creator·thumbnail) 출력. `page-description.html`은 얇은 요약(<50 runes 또는 제목 동일) 시 shotlist 발췌 또는 date·venue·creator·series 메타로 보강(플레이스홀더 값 제외).
- **검증**: `hugo --minify --panicOnWarning` **EXIT 0** (WARN 0, KO 2258 / EN 2246) · 빌드 산출 meta·search 설명 플레이스홀더 **0건** · `itemprop=description` 플레이스홀더 **0건** · JSON-LD 1,769쪽 · 제목 동일 설명 44건→5건 · 설명 50자 이상 1,774쪽.
- **sitemap**: `ko/sitemap.xml` 1,127 / `en/sitemap.xml` 1,122 — 아이템 숫자 ID 867건×2 단일 형태 유지(이중 URL 없음). ① URL 통일 현행 유지 판단 재확인.
- **robots**: 라이브 209행 — Cloudflare Managed(`ai-train=no` + 학습봇 Disallow)와 저장소 `layouts/robots.txt`(`ai-train=yes` + Allow) **정책 상충 지속**. 이 VM에 `CLOUDFLARE_API_TOKEN`/`cf` 인증 없음 → 관리형 robots 차단 해제 불가(소유자 조치).
- **Cloudflare 봇 설정**: `Python-urllib/3.9` UA **403**, `Googlebot`/`Mozilla` 200 — Free 플랜 WAF Skip 룰 불가, `fight_mode`·`browser_check`·`is_robots_txt_managed` 대시보드 조정은 소유자 판단.
- **얇은 아이템**: description_status <50 runes 또는 제목 동일 118~123건(ko) → 템플릿에서 shotlist/메타 보강. shotlist 없는 원천 얇은 항목(영문 Big Picture 계열 등)은 원천 아카이브 보강 범위 결정 필요. 메타 description 플레이스홀더 필드(`description: 숏리스트/해당없음` 1,011건)는 저장소 유지하되 SEO 경로에서 미사용.
- **미해결(이슈 open 유지)**: GSC Pages 리포트 제외 사유 확인(소유자 UI) · 적용 후 재색인 확인(배포 후 1~2주) · CF 봇/robots 정책 조정(소유자) · shotlist 부재 아이템 원천 보강 범위.

---
## 2026-12-27 KST — GSC 색인 개선 4종 점검·적용 (facwa #10, req-20261227-151641-16530a)

- **접수**: 소유자 메일로 archivej-vm에서 #10 처리 지시. 과거 코멘트(12-22)의 "local 전용" 지정은 본 메일로 대체됨.
- **③ 콘텐츠 보강(적용)**: 아이템 `description`(숏리스트·Shot list·해당없음 플레이스홀더) 대신 **`description_status`(아카이브 요약, 1,625건 실질 텍스트)** 를 메타·OG·Twitter·검색·Markdown 설명과 페이지 본문에 노출하도록 템플릿 수정. shotlist는 검색 `contents`에 포함. 신규: `layouts/partials/seo/page-description.html`·`opengraph.html`·`twitter-cards.html`, 수정: `baseof.html`·`items/single.html`·`search.json`·`single.md`·`index.md`.
- **검증**: `hugo --minify --panicOnWarning` EXIT 0 (KO 2258 / EN 2246) · `/items/157/` 메타 `description_status` 본문 출력(기존 `숏리스트` 제거) · `search/index.json` 설명 플레이스홀더 ko/en 각 0건 · `/items/887/`·`/en/items/157/` canonical·hreflang 정상 유지.
- **① URL 통일(판단: 현행 유지)**: 아이템 867건 전부 숫자 slug(`/items/{id}/`) 단일 형태 — 이중 URL 없음, GSC 표본 `/items/157/`·`/en/items/157/` PASS. 슬러그 전환 시 867×2 301 매핑·색인 리스크가 커 **별도 결정 전까지 숫자 ID 유지**로 기록.
- **② WAF Googlebot 예외(소유자 조치)**: 이 VM에 `CLOUDFLARE_API_TOKEN` 없음(`cf auth whoami` 미인증). Free 플랜 WAF Skip 룰 불가 → `fight_mode`·`browser_check`·`is_robots_txt_managed` 대시보드 조정 여부는 소유자 판단.
- **④ en canonical(완료 재확인)**: `/`·`/en/` canonical + hreflang(ko/en/x-default) 라이브·빌드 산출물 모두 정상.
- **미해결(이슈 open 유지)**: GSC Pages 리포트 제외 사유 확인(소유자 UI 전용) · 적용 후 재색인 상태 확인(배포 후 1~2주) · 잔여 얇은 페이지(shotlist 부재 등 700여 건) 원천 보강은 archivej 파이프라인/소유자 범위 결정 필요.

---
## 2026-12-22 KST — agent-readiness: isitagentready 스캔 8항목 pass (facwa #15)

- **표준 적용**: plans `2026-12-22-agent-readiness.md` — `layouts/robots.txt` 20그룹( Content-Signal yes×3 + AI 19종, 기존 전건 Allow 정책 유지) · `static/_headers` Link 4종 · `api-catalog`(linkset, anchor=/api/inquiry) · `auth.md` 익명 경로 · PRM(`authorization_servers: []`) · Markdown(config+layouts+`functions/_middleware.js`, 산출 2,246개).
- **빌드 참고**: 이 VM의 hugo는 qemu 에뮬레이션 → 1,840 md × 2포맷 빌드에 **738초** 소요(정상 완료·error 0). GOMAXPROCS=3으로 OOM 회피.
- **배포·스캔**: PR #16 병합 `4cd13fa` → Pages deploy success → **isitagentready 8/8 pass** (robotsTxtAiRules·contentSignals·markdownNegotiation·sitemap·linkHeaders·apiCatalog·authMd·oauthProtectedResource).
- **관찰**: facwa.kr 존 레벨에서 별도 robots.txt(57그룹+content-signals 고지문, 저장소 출처 없음) 서빙 — ai-train=no 표기가 공개 아카이브 정책과 불일치. 스캔은 pass, 차단 아님 — 필요 시 별건 추적.
- 롤아웃: livinglab-smu ✅ → **facwa ✅** → jydh → 도시별.

---
## 2026-12-21 13:05 KST — https://facwa.kr/library/ (ko/en partial factory 데모 페이지) 제거 (facwa #13)

- **삭제·배포**: Partial Factory 데모 잔여 페이지인 `content/library.md`·`content/library.en.md` 제거([facwa #13](https://github.com/text-consulting-group/facwa/issues/13), [PR #14](https://github.com/text-consulting-group/facwa/pull/14) 병합, Pages 배포 `eab3bc82` `success`).
- **검증**: 클린 `hugo --minify --panicOnWarning` EXIT 0 (KO 1374 / EN 1362), 빌드 산출물·라이브 `sitemap.xml` `/library/` 제외, 신규 배포 URL 및 `facwa.kr/en/library/` HTTP 404(엣지 전파 중 `facwa.kr/library/` `x-robots-tag: noindex` 전환) 확인, GSC `sitemap.xml` 재제출 후 `#13` close.

## 2026-12-21 12:42 KST — GSC 별칭 4건 HTTP 404 해소: disableAliases + _redirects 301 전환 (facwa #12)

- **원인 해소**: `R1 한국전쟁`~`R4 빅 픽쳐` `_index.en.md`의 `aliases:` 4건(`/en/items/r1-한국전쟁/`, `r2-dmz판문점`, `r3-일본군위안부`, `r4-빅-픽쳐`)이 라이브 HTTP 404 및 GSC 중복/미색인 상태였던 것을 해소하기 위해 `config/_default/config.yml`에 `disableAliases: true` 추가 및 `static/_redirects`에 4건 HTTP 301 영구 리다이렉트 규칙 등록.
- **검증**: 클린 `hugo --minify --panicOnWarning` EXIT 0 (KO 1375 / EN 1363) · 4건 구 alias HTML 스텁 부재 및 `_redirects` 301 규칙 4건 출력 확인.

## 2026-11-30 KST — GSC Pages 사례 4종 확인 (archivej #40)

- 소유자 전달 사례(페이지네이션 중복 / Duplicate without user-selected canonical / Page with redirect / 403 차단) 실측: 공통 원인 = HTML canonical·hreflang 부재 + URL 형태 혼재(숫자형 867·슬러그 14·페이지네이션) + 일시 403(현재 미재현). 개선 제안은 #40 코멘트 — 수정 없음(확인 범위).
# work-log — archivej/facwa

## 2026-11-30 KST — GSC Pages 사례 5종 종합 분석

- 소유자 알림의 GSC Pages 사례 5종(Alternate canonical·Duplicate canonical·Redirect·403·Crawled-not-indexed 1.14k) 실측 확인.
- 핵심 원인 3가지: ①이중 URL 구조(`/items/145/` vs 슬러그) ②간헐적 403(WAF/레이트리밋) ③콘텐츠 얇음(main text 300~800자).
- sitemap 총 2,676 URL(ko 1,350 + en 1,326), 색인 안 됨 1.14k(43%).
- 개선 방향: URL 통일(숫자→슬러그 301), WAF Googlebot 예외, 콘텐츠 보강, en canonical 전략 검토.
- archivej #40 코멘트 기록.

## 2026-11-30 KST — GSC 알림 점검: 색인 중단 사유 (archivej #40)

- 소유자 알림("New reasons prevent pages from being indexed") 확인 — robots.txt(Googlebot 미차단·AI 크롤러만 차단)·페이지(200·index,follow)·sitemap(ko 1,128/en 1)·키워드 유입(11/21~11/28) 모두 정상, 부분 제외. 제외 사유 확정은 GSC UI Pages 리포트만 가능(API 미제공). 개선 제안은 #40 코멘트.

## 2026-12-17 KST — preview 프로젝트 분리 규칙 문서화 (facwa #11)

- facwa #11 잔여 완료 조건("preview 프로젝트 분리 규칙 문서화") 처리 — `AGENTS.md`에 **Cloudflare 배포 규칙** 섹션 신설.
- 문서화 내용: ①`cf` CLI 단일 경로·`CLOUDFLARE_API_TOKEN` 인증(archivej #74) ②프로덕션 = git 연동 프로젝트 `facwa` / branch `main` 자동 빌드 ③스모크·검증 배포 production 금지 — preview 브랜치 또는 별도 preview 프로젝트만 사용 ④배포 전 project·branch 2회 확인.
- 라이브 재검증: `https://facwa.kr/` → 200 · 328,260B · 「홈 | 평화월딩영상아카이브」 정상 (2026-12-17).
- 2026-12-15 스모크 교체 사고의 복구·이력 기록은 앞선 체크리스트에서 완료된 상태(본 이슈 2/3).

## 2026-12-18 KST — Pages git 빌드 4연속 실패 수정 + #11 close

- **빌드 실패 재현·수정**: CF git 빌드 4건 전부 failure(12-17) → Hugo 0.147.7 로컬 재현으로 원인 확인 — `layouts/partials/marketing/**` 17개 템플릿의 `hugo.Data`가 0.147.7에서 `can't evaluate field Data` 오류 → **`site.Data`로 일괄 교체** (40 occurrence). `hugo --minify` EXIT 0 (2,886파일).
- **배포·검증**: push → CF `67c1b7e9` **build success → deploy success**. 라이브: `/` 200 · 「홈 | 평화월딩영상아카이브」 · **`/nonexistent-xyz/` 404** (15200ba catch-all 수정 최초 반영 확인).
- **#11 잔여 완료 조건**: preview 프로젝트 분리 규칙을 AGENTS.md `## Cloudflare 배포 규칙` 섹션에 문서화 → **3/3 충족 close**.
- 참고: 시스템 hugo 0.172.2는 qemu 에뮬 환경에서 빌드가極히 느림(15분+) — 로컬 검증은 CF 동일 버전 0.147.7 권장. `.Params.description` 등 deprecation WARN 다수(0.169+) — `--panicOnWarning` 사용 시 패닉, 후속 정리 대상.

## 2026-12-18 KST — deprecation WARN 정리 + HUGO_VERSION 정합 (0.172.2 통일)

- **deprecation 정리** (`bdfcd8a`): 페이지 레벨 `.Params.description`/`.Params.Description` → `.Description` (9파일) · `.Params.date` → `.Date` (search.json — 일반 아이템 1,734건 전부 date 보유로 안전) · `resources.PostProcess` 제거 (baseof — CSS A/B 바이트 동일 확인). 17개 템플릿 `hugo.Data` 복원(0.156+ 정답 API — `.Site.Data`는 0.172에서 제거됨).
- **HUGO_VERSION 미적용 문제 해소** (`96847c4`): CF가 git 배포 시 배포 env를 **`wrangler.jsonc`의 `vars`로 덮어써서** API(`cf pages edit`)로 설정한 `HUGO_VERSION`이 매번 지워짐 → 기본 0.147.7로 빌드돼 `hugo.Data` 오류(진단: preview 브랜치 + 빌드 로그 캡처 래퍼로 원격 로그 확보). `wrangler.jsonc` `vars.HUGO_VERSION = "0.172.2"` 추가로 해결.
- **검증**: 게이트 `hugo --minify --panicOnWarning` **EXIT 0** (WARN 0) · CF 프로덕션 `fe24abf9` **deploy success (Hugo 0.172.2)** · facwa.kr 200 · 「홈 | 평화월딩영상아카이브」 · 음수경로 404 · generator=Hugo 0.172.2.
- **AGENTS 갱신**: Cloudflare 배포 규칙에 "HUGO_VERSION은 wrangler.jsonc vars에" 항목 추가. 진단용 debug-build-log 브랜치·빌드 래퍼는 전건 제거.
