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
