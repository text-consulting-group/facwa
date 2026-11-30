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
