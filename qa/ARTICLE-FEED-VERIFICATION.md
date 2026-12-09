# 기사 RSS·Atom 확인 기록

확인 기준일: 2026-12-04 (Asia/Seoul). 사이트의 공개 HTML에 있는 RSS 선언, 매체의 공식 RSS 안내, 실제 피드 HTTP 응답을 대조했다. 기사 본문을 데이터 파일로 보관하지 않았으며 표에는 제목·URL·게시일·필자 메타데이터만 남겼다. 피드가 발견되지 않았다는 결과는 해당 매체에 RSS가 절대로 없다는 뜻이 아니다.

## 그룹별 결과

| 그룹 | 확인 결과 | 권장 처리 |
| --- | --- | --- |
| ko-A-cha | 법률신문 공식 홈페이지가 기존 `gn_rss_allArticle.xml`을 선언. HTTP 200, RSS 50항목. 이번 최신 50항목의 제목·author에서 차병직을 확인하지 못함 | 피드 유지. 필자 조건에 맞지 않으면 검색 API로 전환. 다른 기자의 기사를 차병직 글로 표시하지 않음 |
| ko-A-lee | 본인 네이버 블로그 HTML이 `https://rss.blog.naver.com/lifeisntcool.xml`을 RSS로 선언. HTTP 200, UTF-8, 50항목 | 새 피드 추가 가능. 이 정확한 계정에서 온 author `lifeisntcool`을 이동진으로 연결 |
| ko-B-sci | 기존 ZDNet FeedBurner RSS HTTP 200, UTF-8, 30항목 | 기존 피드 유지. 인사·부고와 주제 외 기사는 계속 제외 |
| ko-B-lit | YES24 공식 안내에 `https://www.yes24.com/_par_/Rss/Chyes.xml` 존재. HTTP 200이나 항목 0개. 창비·채널예스 현재 홈페이지에 RSS/Atom 선언 없음 | 빈 피드를 정상 갱신 성공으로 세지 않음. 검색 API 필요 |
| en-iwf | 기존 `https://www.insideworldfootball.com/feed/` 직접 요청에서 HTTP 403. 이전 작업의 성공 기록과 이번 응답이 다름 | 실패 시 저장된 목록/검색 API로 전환. 이번 확인으로 상시 성공을 보장하지 않음 |
| en-skc | 공식 News & Analysis HTML HTTP 200. RSS/Atom/feed 링크 선언 없음. 검색 결과에서도 공식 뉴스 RSS를 확인하지 못함 | 검색 API 필요. SkillCorner 데이터 API·PyPI 배포 RSS를 뉴스 피드로 혼동하지 않음 |
| en-ath | 검색 도구가 nytimes.com을 robots 차단으로 표시. 공식 피드 본문 검증 불가 | 확인된 기존 풀과 검색 API 사용. 아래 외부 디렉터리의 후보를 검증된 피드로 취급하지 않음 |

## 새로 확인한 이동진 피드

- 선언 페이지: https://blog.naver.com/lifeisntcool
- 공개 HTML의 선언: `rel="alternate" type="application/rss+xml" href="https://rss.blog.naver.com/lifeisntcool.xml"`
- 피드: https://rss.blog.naver.com/lifeisntcool.xml
- 채널 제목: 언제나 영화처럼
- 형식: RSS 2.0, UTF-8, 50항목
- 항목의 `author`: lifeisntcool

| 제목 | 링크 | 피드 게시일 | 카테고리 |
| --- | --- | --- | --- |
| 마음 + 18 | https://blog.naver.com/lifeisntcool/224503149997?fromRss=true&trackingCode=rss | Thu, 03 Dec 2026 21:02:27 +0900 | Life isn't cool |
| 부재를 어떻게 찍을 것인가 | https://blog.naver.com/lifeisntcool/224497461329?fromRss=true&trackingCode=rss | Sun, 29 Nov 2026 23:36:23 +0900 | 셀룰로이드 드림 |

현재 코드의 `required: '이동진'` 검사는 `lifeisntcool` 문자열을 통과시키지 않는다. 필자 매핑은 `ko-A-lee`이며 링크의 네이버 계정 경로가 정확히 `lifeisntcool`인 경우에만 적용해야 한다. 다른 블로그나 임의 검색 결과의 author를 이동진으로 덮어쓰면 안 된다. `fromRss`, `trackingCode`는 추적 매개변수이므로 canonical URL에서 제거하면 기존 원문 링크와 중복을 줄일 수 있다. 글에 없는 게시일을 수집 시각으로 대신 채우지 않는다.

## 기존 법률신문 피드 표본

- 홈페이지 RSS 선언: https://www.lawtimes.co.kr/
- 피드: https://cdn.lawtimes.co.kr/rss/gn_rss_allArticle.xml

| 제목 | 링크 | 피드 게시일 | dc:creator |
| --- | --- | --- | --- |
| 바른, 경찰수사대응팀 세미나 개최 | https://www.lawtimes.co.kr/news/articleView.html?idxno=230578 | Thu, 03 Dec 2026 18:51:36 +0900 | 이동찬 기자 |
| ‘하트시그널’ 장천 변호사, ‘법률사무소 장천’ 개업 | https://www.lawtimes.co.kr/news/articleView.html?idxno=230592 | Thu, 03 Dec 2026 18:50:49 +0900 | 김지현 기자 |

위 표본은 피드 작동 확인용이며 차병직 추천 후보가 아니다. 최신 RSS가 짧기 때문에 차병직 새 칼럼이 피드 범위에서 빠질 수 있다. 홈페이지 공통 푸터의 ‘편집인 차병직’ 표기를 개별 기사 필자로 사용하면 안 된다.

## YES24의 공식 피드가 아직 유효한지

- 공식 안내: https://www.yes24.com/rss/ChyesBlog.aspx
- 안내에 적힌 주소: https://www.yes24.com/_par_/Rss/Chyes.xml
- 직접 응답: HTTP 200, Content-Type `text/xml`, XML 선언 `euc-kr`, 채널 제목 ‘채널예스 & YES블로그 새소식-채널예스’, item 0개.

현재 항목이 없으므로 새 글 두 편의 메타데이터를 제시할 수 없다. `response.text()`는 UTF-8로 읽으므로 향후 이 피드를 사용한다면 XML 선언 또는 HTTP charset을 확인한 뒤 `TextDecoder('euc-kr')`가 필요하다. 지금 빈 피드를 추가해 문학 그룹의 실시간 갱신을 완료했다고 보고하면 안 된다.

## 확인 불가한 Athletic 후보

외부 RSS 디렉터리 Feeder는 축구 피드를 `https://www.nytimes.com/athletic/rss/football/`로 소개한다.

- https://feeder.co/knowledge-base/rss-content/sports-news-rss-feeds/
- https://feeder.co/discover/981f624e5b/nytimes-com-athletic-football-soccer

이는 탐색 단서일 뿐 이번 작업에서 공식 응답을 검증하지 못했다. 검색 도구의 robots 차단을 다른 네트워크 경로나 프록시로 우회하지 않았다. 데이터 API나 비공개 엔드포인트도 사용하지 않았다.

## 필요한 서버 설정

키 없는 RSS로 이번에 새로 확실히 늘릴 수 있는 그룹은 이동진 1개다. 나머지 검색용 서버 변수는 기존 구현대로 `NAVER_CLIENT_ID` + `NAVER_CLIENT_SECRET`(국내 뉴스), `BRAVE_SEARCH_API_KEY`(영문 포함) 또는 기존 고객의 `GOOGLE_SEARCH_API_KEY` + `GOOGLE_SEARCH_ENGINE_ID`이다. 키가 없거나 피드·검색이 실패하면 저장된 링크 풀로 돌아가고 그룹별 실패 상태를 유지한다. 새로고침당 실제 외부 조회가 무제한으로 반복되지 않도록 6시간 캐시를 유지한다.
