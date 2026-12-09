# 경영경제 추가 실제 사례 검증

검토일: 2026-12-04 (Asia/Seoul). 편집 대상은 src/data/business/actualCasesExtra.ts와 이 메모다.

| 항목 | 결과 |
|---|---:|
| 이번 대상 | 125 |
| 문서화된 사례 추가 | 125 |
| 미완료 | 0 |
| 기존 185개와 ID 중복 | 0 |
| 동일한 전체 설명 중복 | 0 |
| 사용한 고유 출처 URL | 61 |
| 통합 후 문서화된 전체 항목 | 310 / 310 |

## 검증 방법과 범위

기업 공시(SEC), 기업의 직접 설명, 정부·중앙은행·국제기구의 정책 자료, 소장기관의 유물·기록 설명, 연구자의 논문·강연을 검색하고 사실을 대조했다. 기업 자체 자료는 해당 회사의 공시·설명임을 뜻하며 독립적인 성과 인과 검증을 뜻하지 않는다. 표의 직접 열기 제한은 사실 미확인과 구분한다. IMF 장은 공식 검색 색인에 반환된 본문과 초록으로 확인했으며 직접 열기는 도구에서 제한되었다.

확인된 기업 운영·정책·기록을 먼저 쓰고, 그 사실에 이론을 적용하는 해석은 ‘관점’, ‘분석’, ‘확인해야 한다’로 구분했다. Toyota가 제약이론·리틀의 법칙·파레토 분석을 명시적으로 채택했다거나 Airbnb가 블루오션·오스트리아학파를 채택했다고 주장하지 않는다. 관리도·손익분기점·지각도·BCG처럼 추가 측정이 필요한 항목은 실제 계산 결과나 도입 실적으로 꾸미지 않았다.

- 파치올리를 복식부기의 발명자로 단정하지 않았다.
- ECLAC 구조주의와 종속이론을 구분했다.
- 미국 설탕의 관세할당을 절대 수입 금지 쿼터와 구분했다.
- 국가별 토지 생산성을 전체 투입의 절대우위로 확대하지 않았다.
- 구매력평가를 통화 가치 투자 신호로 해석하지 않았다.
- Airbnb의 전체 예약금액·플랫폼 매출·고객 보관자금을 구분했다.
- FCA의 화면 선택 실험을 실제 부채 감소 효과로 단정하지 않았다.
- 보유효과·확률 가중은 실제 연구 사례로 표시했다.
- IDEO의 접근 제한 PDF를 직접 확인된 공식 블로그로, CBP의 스크립트 오류 페이지를 USTR 보고서로, 경매 회고를 NSF의 연구자 인터뷰로 교체했다.

## 기술 검사

- npm run check 통과.
- 125개 ID가 실제 학습 목록에 존재하고 기존 사례와 겹치지 않음.
- 모든 사례 applicationKind=documented, 제목·본문·HTTPS 출처 존재.
- 125개 전체 설명이 서로 다름.
- 최종 통합 businessTopics 310개 모두 documented 확인.

## 분류별 이번 보완 수

| 분류 | 추가 수 |
|---|---:|
| 경영의 역사 | 15 |
| 경제의 역사 | 15 |
| 경영사조 | 8 |
| 경제사조 | 9 |
| 전략 | 9 |
| 마케팅 | 9 |
| 회계·재무 | 6 |
| 운영 | 10 |
| 창업 | 8 |
| 미시경제 | 9 |
| 국제경제 | 12 |
| 조직·인사 | 2 |
| 거시경제 | 5 |
| 행동경제 | 8 |

## 출처별 사용 항목

| 출처 | 연결 항목 수 | 확인 범위 | 항목 ID |
|---|---:|---|---|
| [Banca d’Italia — Mesopotamian clay tablets](https://www.bancaditalia.it/servizi-cittadino/musei-e-visite/museo-moneta/tavolette-mesopotamiche/index.html?com.dotmarketing.htmlpage.language=1&dotcache=refresh) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-193 |
| [Bank of England — Adam Smith의 분업·전문화와 지폐 도안, 2006](https://www.bankofengland.co.uk/news/2006/october/adam-smith-to-feature-on-new-series-20-banknote) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-213 |
| [ILO — Rana Plaza 이후 노사정 의류산업 개혁 합의, 2013](https://www.ilo.org/resource/news/ilo-mission-bangladesh-results-action-plan-reforming-garment-industry) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-214 |
| [FERC — Understanding Energy Markets](https://ferc.gov/understanding-energy-markets) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-215 |
| [GPS.gov — 민간 GPS 신호의 전 세계 공개 제공](https://www.gps.gov/gps) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-255 |
| [World Bank — Bangladesh Systematic Country Diagnostic 2021 Update](https://documents1.worldbank.org/curated/en/178451636728252454/pdf/Bangladesh-Systematic-Country-Diagnostic-2021-Update.pdf) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-261 |
| [UK Parliament — The Legacies of British Slave-ownership](https://www.parliament.uk/about/living-heritage/evolutionofparliament/2015-parliament-in-the-making/get-involved1/2015-parliament-in-the-making-events/the-legacies-of-british-slave-ownership/) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-economy-07 |
| [UK Parliament — Enclosing the Land](https://www.parliament.uk/about/living-heritage/transformingsociety/towncountry/landscape/overview/enclosingland/) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-economy-08 |
| [GitLab Handbook — Organizational Structure](https://handbook.gitlab.com/handbook/company/structure/) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-people-05 |
| [Microsoft — 2024 Proxy Statement의 성과·보상 체계](https://www.sec.gov/Archives/edgar/data/789019/000119312524242883/d858775ddef14a.htm) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-people-11 |
| [FERC — Energy Price Formation](https://www.ferc.gov/industries-data/electric/electric-power-markets/energy-price-formation) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-micro-09 |
| [CBO — Monthly Budget Review: Summary for Fiscal Year 2024](https://www.cbo.gov/publication/60843/html) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-macro-06 |
| [CBO — Additional Information About the Updated Outlook, 2021–2031](https://www.cbo.gov/publication/57373) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-macro-13 |
| [USDA FAS — World Agricultural Production, July 2024](https://fas.usda.gov/sites/default/files/2024-07/production.pdf) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-international-01 |
| [World Bank — International Comparison Program 2021 Data](https://www.worldbank.org/en/programs/icp/data) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-international-09 |
| [U.S. BEA — International Transactions, 4th Quarter and Year 2024](https://www.bea.gov/news/2025/us-international-transactions-4th-quarter-and-year-2024) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-international-10 |
| [Richard H. Thaler — 2017 Nobel Prize Lecture의 실제 거래 실험](https://www.nobelprize.org/uploads/2018/01/thaler-lecture.pdf) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-behavioral-09 |
| [Nobel Prize — 2002년 경제학상 연구 해설: Prospect Theory](https://www.nobelprize.org/uploads/2018/06/advanced-economicsciences2002-3.pdf) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-behavioral-11 |
| [The Met — 우루크의 곡물 배분 점토판](https://www.metmuseum.org/art/collection/search/327385) | 2 | 공식 원문 열기 또는 PDF 확인 | sb-business-181, biz-v2-history-economy-01 |
| [ICAEW — The Earliest Books on Bookkeeping](https://www.icaew.com/library/library-collection/historical-accounting-literature/earliest-books-on-bookkeeping) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-182 |
| [Library of Congress — The Day of Two Noons](https://guides.loc.gov/this-month-in-business-history/november/day-of-two-noons) | 2 | 공식 원문 열기 또는 PDF 확인 | sb-business-184, biz-v2-history-management-05 |
| [Smithsonian — Carbons to Computers: Scientific Management](https://www.smithsonianeducation.org/educators/lesson_plans/carbons/text/birth.html) | 3 | 공식 원문 열기 또는 PDF 확인 | sb-business-185, sb-business-201, biz-v2-history-management-06 |
| [UNESCO — Neolithic Site of Çatalhöyük](https://whc.unesco.org/en/list/1405/) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-192 |
| [UK Parliament — Parliament and the East India Company](https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/parliament-and-empire/parliament-and-the-american-colonies-before-1765/parliament-and-the-east-india-company/) | 5 | 공식 원문 열기 또는 PDF 확인 | sb-business-194, sb-business-211, biz-v2-history-economy-03, biz-v2-history-economy-06, biz-v2-movement-economy-09 |
| [World Bank — World Development Report 2020](https://www.worldbank.org/en/publication/wdr2020) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-199 |
| [NIST — Memorial Hermann Sugar Land Hospital의 Baldrige 신청서](https://www.nist.gov/system/files/documents/2018/05/10/2016-memorial-hermann-sugar-land-application-summary.pdf) | 3 | 공식 원문 열기 또는 PDF 확인 | sb-business-208, biz-v2-concept-operations-08, biz-v2-concept-operations-11 |
| [NASA — Lessons Learned](https://www.nasa.gov/nasa-lessons-learned/) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-210 |
| [Archives nationales — Anne-Robert-Jacques Turgot의 정책 기록](https://rdf.archives-nationales.culture.gouv.fr/garance/entities/agent/051046/) | 1 | 공식 원문 열기 또는 PDF 확인 | sb-business-212 |
| [Apple — 2024 Form 10-K, SEC 공시](https://www.sec.gov/Archives/edgar/data/320193/000032019324000123/aapl-20240928.htm) | 8 | 공식 원문 열기 또는 PDF 확인 | sb-business-221, biz-v2-history-management-16, biz-v2-concept-strategy-03, biz-v2-concept-finance-08, biz-v2-concept-finance-09, biz-v2-concept-operations-02, biz-v2-concept-operations-06, biz-v2-concept-international-15 |
| [Costco — 2024 회계정책 주석, SEC 공시](https://www.sec.gov/Archives/edgar/data/909832/000090983224000049/R9.htm) | 4 | 공식 원문 열기 또는 PDF 확인 | sb-business-227, biz-v2-concept-strategy-06, biz-v2-concept-strategy-12, biz-v2-concept-marketing-06 |
| [Costco — 2024년 5월 분기보고서](https://www.sec.gov/Archives/edgar/data/909832/000090983224000029/cost-20240512.htm) | 3 | 공식 원문 열기 또는 PDF 확인 | sb-business-239, biz-v2-concept-marketing-13, biz-v2-concept-finance-03 |
| [Toyota 75-Year History — Adoption of the Supermarket Method](https://www.toyota-global.com/company/history_of_toyota/75years/text/taking_on_the_automotive_business/chapter2/section7/item4.html) | 5 | 기존 검증 출처 재사용; Amazon·Airbnb·Microsoft 원문 재대조 | sb-business-243, biz-v2-movement-management-04, biz-v2-concept-operations-03, biz-v2-concept-operations-07, biz-v2-concept-operations-09 |
| [Airbnb — 2020 Form 10-K, SEC 공시](https://www.sec.gov/Archives/edgar/data/1559720/000155972021000010/airbnb-10k.htm) | 6 | 공식 원문 열기 또는 PDF 확인 | sb-business-249, biz-v2-concept-marketing-07, biz-v2-concept-finance-02, biz-v2-concept-finance-12, biz-v2-concept-startup-07, biz-v2-concept-startup-08 |
| [The London Archives — Livery company members and apprentices](https://www.thelondonarchives.org/your-research/research-guides/livery-company-members-and-apprentices) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-management-01 |
| [UK Legislation — The Limited Liability Act 1855 원문](https://www.legislation.gov.uk/ukpga/1855/133/pdfs/ukpga_18550133_en.pdf) | 2 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-management-02, biz-v2-history-management-03 |
| [ILO — Convention No 1: A landmark for Workers’ Rights](https://www.ilo.org/resource/article/convention-no-1-landmark-workers-rights) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-management-09 |
| [U.S. MARAD — The Emergency Shipbuilding Program](https://www.maritime.dot.gov/multimedia/emergency-shipbuilding-program) | 2 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-management-11, biz-v2-history-economy-12 |
| [Amazon — Original 1997 Letter to Shareholders](https://www.aboutamazon.com/news/company-news/amazons-original-1997-letter-to-shareholders?refid=jppage) | 2 | 기존 검증 출처 재사용; Amazon·Airbnb·Microsoft 원문 재대조 | biz-v2-history-management-13, biz-v2-history-management-17 |
| [Microsoft — 2024 Annual Report](https://www.microsoft.com/investor/reports/ar24/) | 5 | 기존 검증 출처 재사용; Amazon·Airbnb·Microsoft 원문 재대조 | biz-v2-history-management-15, biz-v2-movement-management-15, biz-v2-concept-strategy-08, biz-v2-concept-strategy-09, biz-v2-concept-strategy-11 |
| [Science Museum Group — Boulton and Watt의 회전식 증기기관](https://collection.sciencemuseumgroup.org.uk/objects/co50955/rotative-steam-engine-by-boulton-and-watt-stationary-engine) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-economy-09 |
| [U.S. Census Bureau — Aging in the Americas into the XXI Century](https://www.census.gov/library/publications/1998/demo/ageame.html) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-economy-10 |
| [IMF — Trade and Industrial Policy Reform in Latin America](https://www.elibrary.imf.org/display/book/9781557755179/ch07.xml) | 1 | 공식 검색 색인의 본문·초록 확인; 직접 열기 제한 | biz-v2-history-economy-15 |
| [World Bank — Republic of Korea Overview](https://www.worldbank.org/ext/en/country/korea) | 1 | 기존 검증 출처 재사용; Amazon·Airbnb·Microsoft 원문 재대조 | biz-v2-history-economy-16 |
| [U.S. BEA — Digital Economy, 2017–2022](https://apps.bea.gov/scb/issues/2023/12-december/1223-digital-economy.htm) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-history-economy-19 |
| [Airbnb — 2020 Form S-1 Registration Statement](https://www.sec.gov/Archives/edgar/data/1559720/000119312520294801/d81668ds1.htm) | 14 | 기존 검증 출처 재사용; Amazon·Airbnb·Microsoft 원문 재대조 | biz-v2-movement-management-11, biz-v2-movement-management-14, biz-v2-movement-economy-01, biz-v2-concept-strategy-05, biz-v2-concept-strategy-10, biz-v2-concept-marketing-01, biz-v2-concept-marketing-09, biz-v2-concept-marketing-12, biz-v2-concept-marketing-14, biz-v2-concept-startup-06, biz-v2-concept-startup-10, biz-v2-concept-startup-11, biz-v2-concept-startup-12, biz-v2-concept-micro-14 |
| [IDEO · Tim Brown — Analytics and Inspiration](https://designthinking.ideo.com/blog/analytics-and-inspiration) | 3 | 공식 원문 열기 또는 PDF 확인 | biz-v2-movement-management-13, biz-v2-concept-marketing-04, biz-v2-concept-startup-02 |
| [Federal Reserve — Three Great American Disinflations](https://www.federalreserve.gov/pubs/ifdp/2007/898/ifdp898.htm) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-movement-economy-06 |
| [UN ECLAC — Prebisch와 국제수지 성장 제약](https://biblioguias.cepal.org/prebisch_en/XXIcentury/balance-payments-constraint-growth) | 2 | 공식 원문 열기 또는 PDF 확인 | biz-v2-movement-economy-13, biz-v2-concept-international-02 |
| [Toyota — Toyota Production System](https://global.toyota/en/company/plant-tours/production-system/) | 2 | 기존 검증 출처 재사용; Amazon·Airbnb·Microsoft 원문 재대조 | biz-v2-concept-operations-12, biz-v2-concept-operations-13 |
| [Federal Reserve — 2020년 실업급여와 경기지원금 연구 검토](https://www.federalreserve.gov/econres/notes/feds-notes/acts-of-congress-and-covid-19-unemployment-insurance-benefits-and-stimulus-checks-20210224.html) | 3 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-micro-02, biz-v2-concept-micro-05, biz-v2-concept-macro-04 |
| [CMA — 2019년 호텔 예약 사이트 조사와 시정 약속](https://www.gov.uk/government/news/hotel-booking-sites-to-make-major-changes-after-cma-probe?lang=en) | 4 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-micro-03, biz-v2-concept-behavioral-03, biz-v2-concept-behavioral-04, biz-v2-concept-behavioral-12 |
| [European Commission — Google Shopping Antitrust Decision, 2017](https://ec.europa.eu/newsroom/comp/items/104946) | 1 | 기존 검증 출처 재사용; Amazon·Airbnb·Microsoft 원문 재대조 | biz-v2-concept-micro-11 |
| [NSF — Paul Milgrom과의 주파수 경매 설계 인터뷰](https://www.nsf.gov/science-matters/greatest-auction-ever-qa-paul-milgrom-2020-nobel-laureate) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-micro-12 |
| [Diamond·McQuade·Qian — 샌프란시스코 임대료 규제 연구, AER 2019](https://www.aeaweb.org/articles?id=10.1257/aer.20181289) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-micro-15 |
| [U.S. BLS — CPI Relative Importance and Weight Information](https://www.bls.gov/cpi/tables/relative-importance/) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-macro-07 |
| [U.S. BLS — 2021년 4월 소비자물가 발표](https://www.bls.gov/news.release/archives/cpi_05122021.htm) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-macro-08 |
| [USDA ERS — Sugar and Sweeteners Policy](https://www.ers.usda.gov/topics/crops/sugar-and-sweeteners/policy) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-international-04 |
| [USTR — 2024 USMCA Autos Report to Congress](https://ustr.gov/sites/default/files/2024%20USMCA%20Autos%20Report%20to%20Congress_0.pdf) | 3 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-international-05, biz-v2-concept-international-06, biz-v2-concept-international-07 |
| [HKMA — The Asian Crisis: Lessons for the Future](https://www.hkma.gov.hk/eng/news-and-media/speeches/2002/05/20020521-a) | 2 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-international-08, biz-v2-concept-international-14 |
| [FCA — Weighing Anchor on Credit Card Debt, 2018](https://www.fca.org.uk/publications/occasional-papers/occasional-paper-no-43-weighing-anchor-credit-card-debt) | 1 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-behavioral-02 |
| [U.S. CFPB — An Essential Guide to Building an Emergency Fund](https://www.consumerfinance.gov/an-essential-guide-to-building-an-emergency-fund/) | 2 | 공식 원문 열기 또는 PDF 확인 | biz-v2-concept-behavioral-10, biz-v2-concept-behavioral-15 |
