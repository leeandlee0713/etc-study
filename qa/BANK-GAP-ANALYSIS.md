> 보완 전 문제은행 조사 기록입니다. 추가 문항을 반영한 최종 수량은 V2-COUNTS.md에 있습니다.

# 문제은행 미달 원인 분석 — 2026-12-04

이 문서는 최종 보완 전 감사 스냅샷이다. 이후 담당자가 평가 문항을 추가하면 수치는 다시 산출해야 한다.

## 수량과 의미

| 과목 | 100 미만 필터 | 은행 0 필터 | 20항목 미만 필터 | 학습카드 | 직접 평가 없는 카드 |
| --- | --- | --- | --- | --- | --- |
| 국어 | 12 | 1 | 11 | 984 | 37 |
| 영어 | 11 | 0 | 10 | 1864 | 5 |
| 역사 | 0 | 0 | 0 | 2488 | 219 |
| 철학 | 42 | 29 | 42 | 311 | 111 |
| 경영경제 | 12 | 0 | 9 | 310 | 27 |
| 과학 | 0 | 0 | 0 | 510 | 3 |
| 음악 | 43 | 2 | 42 | 240 | 52 |
| 미술 | 46 | 14 | 45 | 240 | 93 |
| 영화 | 37 | 7 | 36 | 240 | 14 |
| 건축 | 23 | 0 | 23 | 240 | 0 |

기존 하위 그룹 283개 중 226개가 100문항 미만이고, 이 중 218개는 한 세트의 독립 항목 20개를 확보하지 못한다. 총 561카드는 해당 topicId에 직접 연결된 출제 문항이 없다. 학습 설명 부족과 오답 후보 부족을 구별해야 한다.

## UI와 요구사항 분류

- 상단 과목 안의 학습/퀴즈 메뉴는 tokens.ts SUBJECTS.sections가 정의한다. 전체 메뉴의 문제은행은 모두 100문항 이상이다.
- Quiz.tsx:12는 학습 Topic.group과 문항 Question.group의 합집합을 세부 드롭다운으로 만든다. Quiz.tsx:23은 독립 항목 20개 미만인 그룹을 비활성화하고 전체 분류 이용을 표시한다.
- 국어 어휘4분류, 영어 단어4분류, 과학11분류, 경영의 역사/경제의 역사/경영사조/경제사조와 핵심분야, 역사의 지역·국가는 사용자가 명시한 분류이다. 이들의 부족은 학습용 부가필터라고 설명하며 숨길 수 없다.
- 철학·예술의 세부 시대/지역 이름은 학습 분류에서 자동 생성된 부가필터다. 사용자에게 시대별 퀴즈를 약속한 만큼, 기존 데이터로 20항목이 안 되는 좁은 범위를 완성된 세트처럼 표시해서도 안 된다.

## 엔진 제약과 누락 원인

1. quiz.ts:63~70 peerKey는 과목·section·group·level·era·fineField를 전부 일치시킨다. availableTopicModes(:243~256)는 각 모드에서 서로 다른 오답3개가 없으면 학습 항목 전체를 제외한다.
2. buildQuizBank(:260)는 이미 만들어진 전체 은행을 하위필터로 거른다. 필터 적용 순서 문제는 아니다. :269~275는 일반 개념당 최대4개의 단서를 사용한다. 과목별 authored 문항이 없는 고립 항목은 출제되지 않는다.
3. 철학 자체 데이터 makeBank(index.ts:26~27)에도 동일한 peer 조건이 있다. 소크라테스처럼 기초 난도에 동시대 후보3명이 없으면 생성은행과 authored은행 모두 비게 된다.
4. group 조건만 제거하면 철학·예술 미평가 항목은 하나도 복구되지 않는다. 경영27/과학3은 복구될 수 있지만 fineField·era가 대부분 비어 있어서, 과학적 관리론의 오답에 중상주의·중농주의가 들어가는 부작용이 생긴다. 전역 완화는 부적절하다.
5. 경영 실제 사례 application과 생애 coreDetails/biographyDetails는 현재 clueDetails(:123~135)에 포함되지 않는다. 단순 사례 연결만으로 문제은행 수가 늘지 않는다. 학습 내용을 근거로 대상 개념 자체의 오개념을 묻는 authored 문항을 쓰는 편이 안전하다.
6. authored 문제와 생성 문제의 의미상 중복을 별도로 점검할 필요가 있다. authored는 prompt fingerprint, 생성은 topic 내부 clue 문자열로만 중복 검사한다(:263~275). 같은 사실을 다른 안내문으로 감싼 문제를 새 학습 근거처럼 세지 않는다.

## 과학·경영·철학의 최소 수정안

- 과학은11개 하위분류가 모두100 이상(168~213문항)이다. 물리 기초의 전류와 전압/파동과 소리/전자기 유도3개만 독립평가가 없다. 각각 대상 자체의 오개념을 묻는 문항으로 연결하면 난도나 분야 완화 없이 해결된다.
- 경영은 아래12개 필터가 미달이다. 총251문항이 부족하며,9개 핵심분야는 직접평가되는 학습항목이20개에 미달한다. 먼저 미평가27개에 문항을 연결하면 모든 핵심분야가20개의 학습항목을 확보할 수 있다. 그 다음 사례·조건·한계 중 서로 다른 질문을 추가해야100개가 된다. 동일질문의순서변경은수량에포함하지않는다.

| 분류 | 그룹 | 현재은행 | 독립세트크기 | 100까지부족 |
| --- | --- | --- | --- | --- |
| 시대별 사조 | 경영사조 | 93 | 20 | 7 |
| 시대별 사조 | 경제사조 | 85 | 20 | 15 |
| 핵심개념 | 전략 | 78 | 19 | 22 |
| 핵심개념 | 마케팅 | 82 | 19 | 18 |
| 핵심개념 | 조직·인사 | 81 | 19 | 19 |
| 핵심개념 | 회계·재무 | 78 | 18 | 22 |
| 핵심개념 | 운영 | 66 | 17 | 34 |
| 핵심개념 | 창업 | 82 | 18 | 18 |
| 핵심개념 | 미시경제 | 90 | 20 | 10 |
| 핵심개념 | 거시경제 | 71 | 18 | 29 |
| 핵심개념 | 국제경제 | 70 | 18 | 30 |
| 핵심개념 | 행동경제 | 73 | 18 | 27 |

- 철학42개 미달 필터 중29개가0이다. 상당수는그룹전체가1~3개여서 20항목세트 자체가 수학적으로불가능하다. 미평가111개는 자체오개념 문항으로 먼저 연결하고, 좁은 시대 필터에20항목을 약속하려면 실질적인 새학습주제를추가해야한다. 필터통합은 사용자가기대하는시대범위를명확히보여주어야한다.

## 직접 평가와 실제 학습단위의 차이

- 국어 미평가37개는 전부 논리학 이론이며 어휘는0개다. theoryIds 연결은 있어도 현재 정답 기록 topicId에 포함되지 않으면 그 이론의 자동완료로 집계되지 않는다.
- 영어5개는 blow up(숙어1개)와LC학습안내4개다. 안내4개는 Part별 평가와 연결하는 별도 처리 여지가 있다.
- 역사219카드 중159개는 동일 history-event 태그의 다른 카드가 이미 출제된다. 나머지60카드는 고유사건26개이다. 동일사건의 자동완료를 공유하려면 canonical ID를 기록·조회 모두에 일관되게 사용해야 한다.

## 직접 평가 없는 학습카드 목록

| 과목 | 분류 | 그룹 | ID | 제목 |
| --- | --- | --- | --- | --- |
| korean | 논리학 | 기초 논리 | ko-logic-3 | 연역 |
| korean | 논리학 | 기초 논리 | ko-logic-6 | 건전한 논증 |
| korean | 논리학 | 기초 논리 | ko-logic-14 | 필요충분조건 |
| korean | 논리학 | 기초 논리 | ko-logic-16 | 역과 이 |
| korean | 논리학 | 논증과 추론 | ko-logic-38 | 딜레마 |
| korean | 논리학 | 논증과 추론 | ko-logic-41 | 베이즈 갱신 |
| korean | 논리학 | 논증과 추론 | ko-logic-42 | 가설 연역 |
| korean | 논리학 | 명제 논리 | ko-logic-44 | 항진명제·모순명제·우연명제 |
| korean | 논리학 | 명제 논리 | ko-logic-45 | 논리적 동치 |
| korean | 논리학 | 명제 논리 | ko-logic-46 | 분배법칙과 흡수법칙 |
| korean | 논리학 | 명제 논리 | ko-logic-47 | 조건문의 선언형 변환 |
| korean | 논리학 | 조건 추론 | ko-logic-48 | 정확히 하나의 조건 |
| korean | 논리학 | 수량과 집합 | ko-logic-50 | 대부분과 일부의 논리 |
| korean | 논리학 | 술어 논리 | ko-logic-51 | 양화사의 순서 |
| korean | 논리학 | 술어 논리 | ko-logic-52 | 공허한 참과 존재 가정 |
| korean | 논리학 | 술어 논리 | ko-logic-53 | 동일성과 구별 |
| korean | 논리학 | 술어 논리 | ko-logic-54 | 관계의 대칭성과 추이성 |
| korean | 논리학 | 논증 평가 | ko-logic-55 | 정의의 범위와 반례 |
| korean | 논리학 | 논증 평가 | ko-logic-56 | 일관성과 동시 충족 |
| korean | 논리학 | 조건 추론 | ko-logic-57 | 최소 충분 조건 |
| korean | 논리학 | 조건 퍼즐 | ko-logic-58 | 최댓값·최솟값 추론 |
| korean | 논리학 | 조건 퍼즐 | ko-logic-59 | 부분 순서와 고정 순서 |
| korean | 논리학 | 경우의 수 | ko-logic-62 | 합의 법칙 |
| korean | 논리학 | 경우의 수 | ko-logic-63 | 곱의 법칙 |
| korean | 논리학 | 수량과 집합 | ko-logic-64 | 포함과 배제 |
| korean | 논리학 | 경우의 수 | ko-logic-65 | 비둘기집 원리 |
| korean | 논리학 | 자료·인과 | ko-logic-67 | 확률적 독립과 배반 |
| korean | 논리학 | 자료·인과 | ko-logic-69 | 심슨의 역설 |
| korean | 논리학 | 자료·인과 | ko-logic-70 | 측정의 조작적 정의 |
| korean | 논리학 | 자료·인과 | ko-logic-71 | 대조군과 무작위 배정 |
| korean | 논리학 | 자료·인과 | ko-logic-73 | 역인과 |
| korean | 논리학 | 자료·인과 | ko-logic-74 | 선택 효과와 생존 편향 |
| korean | 논리학 | 규칙 적용 | ko-logic-76 | 원칙과 사례의 포섭 |
| korean | 논리학 | 규칙 적용 | ko-logic-77 | 예외와 우선순위 규칙 |
| korean | 논리학 | 논증 평가 | ko-logic-78 | 유추 논증의 강도 |
| korean | 논리학 | 논증 평가 | ko-logic-79 | 최선의 설명으로의 추론 |
| korean | 논리학 | 논증의 기초 | ko-logic-80 | 사실 판단과 가치 판단 |
| history | 특별 연표 | 독일 | history-v2-eu-1-country-5 | 독일 지역의 초기 조각과 악기 |
| history | 특별 연표 | 일본 | history-v2-as-1-country-1 | 일본 열도의 구석기 생활 |
| history | 특별 연표 | 미국 | history-v2-us-1-country-9 | 화이트샌즈의 사람 발자국 |
| history | 특별 연표 | 프랑스 | history-v2-eu-2-country-4 | 라스코 동굴의 벽화 |
| history | 특별 연표 | 스페인·포르투갈 | history-v2-eu-3-country-7 | 알타미라 동굴의 그림 |
| history | 특별 연표 | 일본 | history-v2-as-2-country-1 | 조몬 문화의 전개 |
| history | 특별 연표 | 미국 | history-v2-us-2-country-9 | 클로비스 석기 문화 |
| history | 변곡점 | 인류사의 전환 | history-event-1-turn | 농경과 정착의 확대 |
| history | 특별 연표 | 북유럽 | history-v2-ne-1-country-13 | 스칸디나비아의 재정착 |
| history | 대륙별 연표 | 남미 | history-v2-br-1-continent | 라고아산타 지역의 초기 인류 |
| history | 특별 연표 | 브라질 | history-v2-br-1-country-15 | 라고아산타 지역의 초기 인류 |
| history | 특별 연표 | 프랑스 | history-v2-eu-6-country-4 | 중부유럽 선형토기 문화 |
| history | 특별 연표 | 독일 | history-v2-eu-6-country-5 | 중부유럽 선형토기 문화 |
| history | 특별 연표 | 북유럽 | history-v2-ne-2-country-13 | 북유럽의 농경 확산 |
| history | 대륙별 연표 | 남미 | history-v2-br-2-continent | 브라질 해안의 삼바키 |
| history | 특별 연표 | 브라질 | history-v2-br-2-country-15 | 브라질 해안의 삼바키 |
| history | 변곡점 | 인류사의 전환 | history-event-2-turn | 메소포타미아 도시의 성장 |
| history | 대륙별 연표 | 남미 | history-event-191-continent | 카랄의 도시 문명 |
| history | 특별 연표 | 영국 | history-v2-eu-7-country-3 | 스톤헨지 조성 |
| history | 특별 연표 | 러시아 | history-v2-ne-54-country-14 | 유라시아 초원의 목축 사회 |
| history | 변곡점 | 인류사의 전환 | history-v2-in-1-continent-turn-view | 인더스 문명의 도시화 |
| history | 대륙별 연표 | 아프리카 | history-v2-af-1-continent | 케르마 왕국의 성장 |
| history | 특별 연표 | 북유럽 | history-v2-ne-3-country-13 | 북유럽 청동기 문화 |
| history | 특별 연표 | 미국 | history-v2-us-3-country-9 | 포버티포인트 토축 |
| history | 대륙별 연표 | 북중미 | history-event-189-continent | 테노치티틀란의 건설 |
| history | 대륙별 연표 | 아시아 | history-event-8-continent | 주 왕조의 상 정복 |
| history | 특별 연표 | 로마 | history-v2-eu-11-country-10 | 라티움의 초기 취락 |
| history | 특별 연표 | 러시아 | history-event-56-country-14 | 키이우 루스의 기독교 수용 |
| history | 특별 연표 | 로마 | history-v2-eu-12-country-10 | 에트루리아 도시의 성장 |
| history | 대륙별 연표 | 오세아니아 | history-v2-oc-4-continent | 통가의 라피타 정착 |
| history | 특별 연표 | 북유럽 | history-event-48-country-13 | 루스 초기 국가 형성 |
| history | 특별 연표 | 러시아 | history-event-48-country-14 | 루스 초기 국가 형성 |
| history | 특별 연표 | 로마 | history-event-10-country-10 | 로마 건국 전승 |
| history | 특별 연표 | 러시아 | history-v2-ne-55-country-14 | 흑해 북안의 스키타이 문화 |
| history | 특별 연표 | 북유럽 | history-v2-ne-4-country-13 | 북유럽 철기시대 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-18-core | 진의 중국 통일 |
| history | 변곡점 | 인류사의 전환 | history-event-18-turn | 진의 중국 통일 |
| history | 대륙별 연표 | 아시아 | history-event-18-continent | 진의 중국 통일 |
| history | 대륙별 연표 | 아시아 | history-event-19-continent | 한 왕조의 성립 |
| history | 대륙별 연표 | 아시아 | history-event-21-continent | 고조선 멸망과 한 군현 설치 |
| history | 대륙별 연표 | 아시아 | history-event-23-continent | 고구려 건국 |
| history | 특별 연표 | 독일 | history-v2-eu-53-country-5 | 토이토부르크 숲 전투 |
| history | 특별 연표 | 영국 | history-v2-eu-54-country-3 | 로마의 브리타니아 정복 시작 |
| history | 특별 연표 | 영국 | history-v2-eu-60-country-3 | 하드리아누스 장벽 건설 |
| history | 대륙별 연표 | 북중미 | history-event-188-continent | 마야 고전기의 시작 |
| history | 대륙별 연표 | 남미 | history-v2-br-3-continent | 마라조 섬의 사회 |
| history | 특별 연표 | 브라질 | history-v2-br-3-country-15 | 마라조 섬의 사회 |
| history | 특별 연표 | 로마 | history-event-31-country-10 | 서로마 황제 폐위 |
| history | 특별 연표 | 프랑스 | history-event-32-country-4 | 클로비스의 프랑크 통치 시작 |
| history | 특별 연표 | 독일 | history-event-32-country-5 | 클로비스의 프랑크 통치 시작 |
| history | 특별 연표 | 로마 | history-v2-eu-73-country-10 | 동고트 왕국의 이탈리아 지배 |
| history | 특별 연표 | 그리스·터키 | history-event-33-country-8 | 유스티니아누스의 즉위 |
| history | 특별 연표 | 로마 | history-event-33-country-10 | 유스티니아누스의 즉위 |
| history | 특별 연표 | 북유럽 | history-v2-ne-5-country-13 | 벤델 문화 |
| history | 특별 연표 | 중국 | history-v2-turk-3-country-2 | 돌궐 제1카간국의 성립 |
| history | 특별 연표 | 독일 | history-v2-eu-77-country-5 | 랑고바르드족의 이탈리아 진입 |
| history | 대륙별 연표 | 아시아 | history-event-34-continent | 수의 중국 재통일 |
| history | 특별 연표 | 스페인·포르투갈 | history-v2-med-2-country-7 | 제3차 톨레도 공의회 |
| history | 특별 연표 | 영국 | history-v2-eu-78-country-3 | 캔터베리 선교의 시작 |
| history | 특별 연표 | 러시아 | history-v2-ne-56-country-14 | 동슬라브계 집단의 확산 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-35-core | 당 왕조의 성립 |
| history | 변곡점 | 인류사의 전환 | history-event-35-turn | 당 왕조의 성립 |
| history | 대륙별 연표 | 아시아 | history-event-35-continent | 당 왕조의 성립 |
| history | 대륙별 연표 | 아시아 | history-event-37-continent | 백제의 멸망 |
| history | 대륙별 연표 | 아시아 | history-event-38-continent | 고구려의 멸망 |
| history | 대륙별 연표 | 아시아 | history-event-39-continent | 신라의 나당전쟁 마무리 |
| history | 특별 연표 | 한국 | history-event-39-country-0 | 신라의 나당전쟁 마무리 |
| history | 대륙별 연표 | 아시아 | history-event-40-continent | 발해의 건국 |
| history | 특별 연표 | 한국 | history-event-40-country-0 | 발해의 건국 |
| history | 대륙별 연표 | 아시아 | history-event-41-continent | 나라 천도 |
| history | 특별 연표 | 일본 | history-event-41-country-1 | 나라 천도 |
| history | 특별 연표 | 스페인·포르투갈 | history-event-42-country-7 | 이슬람 세력의 이베리아 진출 |
| history | 특별 연표 | 북유럽 | history-v2-ne-6-country-13 | 비르카 교역도시 |
| history | 특별 연표 | 독일 | history-v2-eu-80-country-5 | 피핀의 프랑크 왕위 획득 |
| history | 특별 연표 | 영국 | history-event-44-country-3 | 린디스판 수도원 습격 |
| history | 특별 연표 | 북유럽 | history-event-44-country-13 | 린디스판 수도원 습격 |
| history | 대륙별 연표 | 아시아 | history-event-45-continent | 헤이안 천도 |
| history | 특별 연표 | 일본 | history-event-45-country-1 | 헤이안 천도 |
| history | 특별 연표 | 프랑스 | history-event-46-country-4 | 카롤루스 대제의 황제 대관 |
| history | 특별 연표 | 프랑스 | history-event-47-country-4 | 베르됭 조약 |
| history | 대륙별 연표 | 북중미 | history-v2-us-4-continent | 차코 캐니언의 중심지 |
| history | 특별 연표 | 미국 | history-v2-us-4-country-9 | 차코 캐니언의 중심지 |
| history | 대륙별 연표 | 아시아 | history-event-50-continent | 고려의 건국 |
| history | 특별 연표 | 한국 | history-event-50-country-0 | 고려의 건국 |
| history | 대륙별 연표 | 아시아 | history-event-52-continent | 고려의 후삼국 통일 |
| history | 특별 연표 | 한국 | history-event-52-country-0 | 고려의 후삼국 통일 |
| history | 대륙별 연표 | 아시아 | history-event-53-continent | 송 왕조의 성립 |
| history | 특별 연표 | 중국 | history-event-53-country-2 | 송 왕조의 성립 |
| history | 대륙별 연표 | 북중미 | history-event-57-continent | 노르드인의 북아메리카 도달 |
| history | 대륙별 연표 | 남미 | history-v2-br-4-continent | 아마존의 인공적 토양과 정착 |
| history | 특별 연표 | 브라질 | history-v2-br-4-country-15 | 아마존의 인공적 토양과 정착 |
| history | 특별 연표 | 영국 | history-v2-ne-12-country-3 | 크누트의 잉글랜드 왕위 획득 |
| history | 대륙별 연표 | 북중미 | history-v2-us-5-continent | 카호키아의 성장 |
| history | 특별 연표 | 미국 | history-v2-us-5-country-9 | 카호키아의 성장 |
| history | 기본연표 | 세계사의 큰 흐름 | history-v2-af-9-continent-core-view | 그레이트 짐바브웨의 성장 |
| history | 변곡점 | 인류사의 전환 | history-v2-af-9-continent-turn-view | 그레이트 짐바브웨의 성장 |
| history | 특별 연표 | 스페인·포르투갈 | history-event-60-country-7 | 포르투갈 왕국의 독립 인정 과정 |
| history | 대륙별 연표 | 아시아 | history-event-61-continent | 가마쿠라 무사 정권의 형성 |
| history | 특별 연표 | 일본 | history-event-61-country-1 | 가마쿠라 무사 정권의 형성 |
| history | 대륙별 연표 | 남미 | history-v2-br-5-continent | 싱구 상류의 정착망 |
| history | 특별 연표 | 브라질 | history-v2-br-5-country-15 | 싱구 상류의 정착망 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-62-core | 칭기즈 칸의 몽골 통합 |
| history | 변곡점 | 인류사의 전환 | history-event-62-turn | 칭기즈 칸의 몽골 통합 |
| history | 대륙별 연표 | 아시아 | history-event-62-continent | 칭기즈 칸의 몽골 통합 |
| history | 특별 연표 | 중국 | history-event-62-country-2 | 칭기즈 칸의 몽골 통합 |
| history | 특별 연표 | 러시아 | history-event-62-country-14 | 칭기즈 칸의 몽골 통합 |
| history | 기본연표 | 세계사의 큰 흐름 | history-v2-in-9-continent-core-view | 델리 술탄국의 시작 |
| history | 대륙별 연표 | 아프리카 | history-event-64-continent | 말리 제국의 성장 |
| history | 특별 연표 | 러시아 | history-event-65-country-14 | 몽골의 루스 침공 시작 |
| history | 대륙별 연표 | 오세아니아 | history-event-197-continent | 마오리의 아오테아로아 정착 |
| history | 대륙별 연표 | 아시아 | history-event-66-continent | 원 왕조 국호 선포 |
| history | 특별 연표 | 중국 | history-event-66-country-2 | 원 왕조 국호 선포 |
| history | 특별 연표 | 그리스·터키 | history-event-67-country-8 | 오스만 세력의 성장 |
| history | 대륙별 연표 | 아프리카 | history-event-68-continent | 만사 무사의 메카 순례 |
| history | 대륙별 연표 | 아시아 | history-event-71-continent | 명 왕조의 성립 |
| history | 특별 연표 | 중국 | history-event-71-country-2 | 명 왕조의 성립 |
| history | 대륙별 연표 | 아시아 | history-event-72-continent | 조선의 건국 |
| history | 특별 연표 | 한국 | history-event-72-country-0 | 조선의 건국 |
| history | 특별 연표 | 북유럽 | history-event-73-country-13 | 칼마르 동맹 |
| history | 대륙별 연표 | 아시아 | history-event-74-continent | 정화의 첫 원정 |
| history | 특별 연표 | 중국 | history-event-74-country-2 | 정화의 첫 원정 |
| history | 대륙별 연표 | 남미 | history-event-192-continent | 잉카 제국의 팽창 |
| history | 대륙별 연표 | 아시아 | history-event-75-continent | 훈민정음 창제 |
| history | 특별 연표 | 한국 | history-event-75-country-0 | 훈민정음 창제 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-76-core | 훈민정음 반포 |
| history | 대륙별 연표 | 아시아 | history-event-76-continent | 훈민정음 반포 |
| history | 특별 연표 | 한국 | history-event-76-country-0 | 훈민정음 반포 |
| history | 특별 연표 | 그리스·터키 | history-event-77-country-8 | 콘스탄티노폴리스 함락 |
| history | 특별 연표 | 로마 | history-event-77-country-10 | 콘스탄티노폴리스 함락 |
| history | 대륙별 연표 | 아시아 | history-event-79-continent | 오닌의 난 |
| history | 특별 연표 | 일본 | history-event-79-country-1 | 오닌의 난 |
| history | 대륙별 연표 | 아프리카 | history-event-80-continent | 디아스의 희망봉 항해 |
| history | 특별 연표 | 스페인·포르투갈 | history-event-80-country-7 | 디아스의 희망봉 항해 |
| history | 대륙별 연표 | 북중미 | history-event-82-continent | 콜럼버스의 카리브해 도달 |
| history | 대륙별 연표 | 남미 | history-event-83-continent | 토르데시야스 조약 |
| history | 특별 연표 | 브라질 | history-event-83-country-15 | 토르데시야스 조약 |
| history | 특별 연표 | 로마 | history-event-228-country-10 | 로마 약탈 |
| history | 대륙별 연표 | 아프리카 | history-v2-af-13-continent | 톤디비 전투와 송가이의 위기 |
| history | 대륙별 연표 | 아시아 | history-event-94-continent | 임진왜란 시작 |
| history | 대륙별 연표 | 아시아 | history-event-95-continent | 세키가하라 전투 |
| history | 대륙별 연표 | 아시아 | history-event-96-continent | 에도 막부의 성립 |
| history | 대륙별 연표 | 아시아 | history-event-99-continent | 병자호란 |
| history | 대륙별 연표 | 아시아 | history-event-101-continent | 청의 베이징 진입 |
| history | 특별 연표 | 스페인·포르투갈 | history-v2-br-25-country-7 | 미나스의 독립 음모 |
| history | 특별 연표 | 스페인·포르투갈 | history-v2-br-26-country-7 | 바이아 음모 사건 |
| history | 특별 연표 | 독일 | history-v2-eu-120-country-5 | 나폴레옹 법전 |
| history | 특별 연표 | 북유럽 | history-v2-ne-38-country-13 | 영국의 코펜하겐 공격 |
| history | 특별 연표 | 스페인·포르투갈 | history-event-116-country-7 | 포르투갈 왕실의 브라질 이전 |
| history | 특별 연표 | 북유럽 | history-v2-ne-39-country-13 | 핀란드의 러시아 편입 |
| history | 특별 연표 | 북유럽 | history-event-118-country-13 | 노르웨이 헌법 제정 |
| history | 특별 연표 | 스페인·포르투갈 | history-event-120-country-7 | 브라질 독립 |
| history | 특별 연표 | 브라질 | history-event-120-country-15 | 브라질 독립 |
| history | 특별 연표 | 스페인·포르투갈 | history-event-194-country-7 | 아야쿠초 전투 |
| history | 특별 연표 | 브라질 | history-event-122-country-15 | 페드루 1세의 퇴위 |
| history | 대륙별 연표 | 아시아 | history-event-123-continent | 오스만 탄지마트 개혁 시작 |
| history | 특별 연표 | 그리스·터키 | history-event-123-country-8 | 오스만 탄지마트 개혁 시작 |
| history | 특별 연표 | 아프리카·중동 | history-event-123-country-12 | 오스만 탄지마트 개혁 시작 |
| history | 특별 연표 | 중국 | history-v2-as-85-country-2 | 임칙서의 아편 단속 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-124-core | 제1차 아편전쟁 시작 |
| history | 변곡점 | 인류사의 전환 | history-event-124-turn | 제1차 아편전쟁 시작 |
| history | 대륙별 연표 | 아시아 | history-event-124-continent | 제1차 아편전쟁 시작 |
| history | 대륙별 연표 | 오세아니아 | history-event-201-continent | 와이탕이 조약 |
| history | 특별 연표 | 중국 | history-event-124-country-2 | 제1차 아편전쟁 시작 |
| history | 대륙별 연표 | 아시아 | history-event-126-continent | 페리 함대의 일본 도착 |
| history | 특별 연표 | 일본 | history-v2-as-40-country-1 | 미일화친조약 |
| history | 기본연표 | 세계사의 큰 흐름 | history-v2-in-13-continent-core-view | 인도 대봉기 |
| history | 특별 연표 | 이탈리아 | history-event-127-country-6 | 이탈리아 왕국의 성립 |
| history | 특별 연표 | 미국 | history-event-129-country-9 | 미국 남북전쟁 시작 |
| history | 특별 연표 | 미국 | history-event-130-country-9 | 미국 수정헌법 제13조 |
| history | 특별 연표 | 일본 | history-v2-as-41-country-1 | 대정봉환 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-131-core | 메이지 유신 |
| history | 변곡점 | 인류사의 전환 | history-event-131-turn | 메이지 유신 |
| history | 대륙별 연표 | 아시아 | history-event-131-continent | 메이지 유신 |
| history | 특별 연표 | 일본 | history-event-131-country-1 | 메이지 유신 |
| history | 특별 연표 | 이탈리아 | history-event-227-country-6 | 로마의 이탈리아 편입 |
| history | 특별 연표 | 로마 | history-event-227-country-10 | 로마의 이탈리아 편입 |
| history | 대륙별 연표 | 아시아 | history-event-133-continent | 강화도 조약 |
| history | 특별 연표 | 한국 | history-event-133-country-0 | 강화도 조약 |
| history | 특별 연표 | 일본 | history-event-133-country-1 | 강화도 조약 |
| history | 대륙별 연표 | 아프리카 | history-event-134-continent | 베를린 회의 |
| history | 특별 연표 | 아프리카·중동 | history-event-134-country-12 | 베를린 회의 |
| history | 특별 연표 | 브라질 | history-event-135-country-15 | 브라질 노예제 폐지 |
| history | 특별 연표 | 브라질 | history-event-136-country-15 | 브라질 공화정 수립 |
| history | 기본연표 | 세계사의 큰 흐름 | history-v2-oc-20-continent-core-view | 뉴질랜드 여성 참정권 |
| history | 변곡점 | 인류사의 전환 | history-v2-oc-20-continent-turn-view | 뉴질랜드 여성 참정권 |
| history | 대륙별 연표 | 아시아 | history-event-137-continent | 동학농민운동 |
| history | 특별 연표 | 한국 | history-event-137-country-0 | 동학농민운동 |
| history | 특별 연표 | 일본 | history-event-137-country-1 | 동학농민운동 |
| history | 특별 연표 | 중국 | history-event-137-country-2 | 동학농민운동 |
| history | 대륙별 연표 | 아프리카 | history-event-138-continent | 아도와 전투 |
| history | 특별 연표 | 이탈리아 | history-event-138-country-6 | 아도와 전투 |
| history | 특별 연표 | 그리스·터키 | history-event-220-country-8 | 아테네 근대 올림픽 |
| history | 특별 연표 | 아프리카·중동 | history-event-138-country-12 | 아도와 전투 |
| history | 대륙별 연표 | 아시아 | history-event-139-continent | 의화단 사건과 열강의 개입 |
| history | 대륙별 연표 | 아시아 | history-event-142-continent | 일제의 한국병합 |
| history | 대륙별 연표 | 아시아 | history-event-143-continent | 신해혁명 |
| history | 대륙별 연표 | 아시아 | history-event-147-continent | 3·1운동과 대한민국 임시정부 |
| history | 특별 연표 | 스페인·포르투갈 | history-v2-eu-136-country-7 | 스페인 내전 시작 |
| history | 대륙별 연표 | 아시아 | history-event-212-continent | 중일전쟁의 전면화 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-154-core | 제2차 세계대전 시작 |
| history | 변곡점 | 인류사의 전환 | history-event-154-turn | 제2차 세계대전 시작 |
| history | 대륙별 연표 | 유럽 | history-event-154-continent | 제2차 세계대전 시작 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-155-core | 제2차 세계대전 종결과 유엔 창설 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-156-core | 한국의 광복 |
| history | 변곡점 | 인류사의 전환 | history-event-155-turn | 제2차 세계대전 종결과 유엔 창설 |
| history | 대륙별 연표 | 북중미 | history-event-155-continent | 제2차 세계대전 종결과 유엔 창설 |
| history | 대륙별 연표 | 아시아 | history-event-213-continent | 일본국 헌법 시행 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-160-core | 중화인민공화국 수립 |
| history | 대륙별 연표 | 아시아 | history-event-160-continent | 중화인민공화국 수립 |
| history | 대륙별 연표 | 아시아 | history-event-214-continent | 일본의 연합국 점령 종료 |
| history | 대륙별 연표 | 아시아 | history-event-215-continent | 도쿄 올림픽과 신칸센 |
| history | 특별 연표 | 스페인·포르투갈 | history-event-224-country-7 | 포르투갈 카네이션 혁명 |
| history | 기본연표 | 세계사의 큰 흐름 | history-event-173-core | 중국의 개혁·개방 전환 |
| history | 변곡점 | 인류사의 전환 | history-event-173-turn | 중국의 개혁·개방 전환 |
| history | 대륙별 연표 | 아시아 | history-event-173-continent | 중국의 개혁·개방 전환 |
| history | 특별 연표 | 러시아 | history-event-178-country-14 | 소련 해체 |
| history | 특별 연표 | 러시아 | history-v2-ne-99-country-14 | 러시아 헌정 위기 |
| history | 대륙별 연표 | 아시아 | history-event-182-continent | 홍콩의 중국 반환 |
| history | 특별 연표 | 러시아 | history-v2-ne-100-country-14 | 러시아 금융위기 |
| philosophy | 시대별 철학사조 | 고대 | phi-movement-1 | 고대 자연철학 |
| philosophy | 시대별 철학사조 | 고대 | phi-movement-7 | 고대 회의주의 |
| philosophy | 시대별 철학사조 | 고대 동아시아 | phi-movement-8 | 유가 |
| philosophy | 시대별 철학사조 | 고대 동아시아 | phi-movement-9 | 도가 |
| philosophy | 시대별 철학사조 | 고대 인도·동아시아 | phi-movement-10 | 불교철학 |
| philosophy | 시대별 철학사조 | 중세 | phi-movement-11 | 스콜라철학 |
| philosophy | 시대별 철학사조 | 중세 | phi-movement-12 | 이슬람 철학 |
| philosophy | 시대별 철학사조 | 중세·근세 동아시아 | phi-movement-13 | 성리학 |
| philosophy | 시대별 철학사조 | 근대 | phi-movement-17 | 독일 관념론 |
| philosophy | 시대별 철학사조 | 근대·현대 | phi-movement-18 | 공리주의 |
| philosophy | 시대별 철학사조 | 근대·현대 | phi-movement-19 | 마르크스주의 |
| philosophy | 시대별 철학사조 | 현대 | phi-movement-20 | 실용주의 |
| philosophy | 시대별 철학사조 | 현대 | phi-movement-22 | 실존주의 |
| philosophy | 철학자 | 고대 | phi-person-1 | 소크라테스 |
| philosophy | 철학자 | 고대 동아시아 | phi-person-4 | 공자 |
| philosophy | 철학자 | 고대 인도 | phi-person-8 | 붓다 |
| philosophy | 철학자 | 중세 | phi-person-11 | 아우구스티누스 |
| philosophy | 철학자 | 중세 동아시아 | phi-person-14 | 주희 |
| philosophy | 철학자 | 근세 조선 | phi-person-15 | 이황 |
| philosophy | 철학자 | 근세 조선 | phi-person-16 | 이이 |
| philosophy | 철학자 | 근대 | phi-person-22 | G. W. F. 헤겔 |
| philosophy | 철학자 | 현대 | phi-person-26 | 존 듀이 |
| philosophy | 철학자 | 현대 | phi-person-32 | 미셸 푸코 |
| philosophy | 철학개념 | 근대·현대 | phi-concept-5 | 자유의지 |
| philosophy | 철학개념 | 근대·현대 | phi-concept-6 | 결정론 |
| philosophy | 철학개념 | 고대 | phi-concept-7 | 이데아 |
| philosophy | 철학개념 | 고대·현대 | phi-concept-8 | 덕 |
| philosophy | 철학개념 | 고대 | phi-concept-9 | 중용 |
| philosophy | 철학개념 | 고대 | phi-concept-10 | 에우다이모니아 |
| philosophy | 철학개념 | 고대 동아시아 | phi-concept-11 | 인 |
| philosophy | 철학개념 | 고대 동아시아 | phi-concept-12 | 예 |
| philosophy | 철학개념 | 고대 동아시아 | phi-concept-13 | 무위 |
| philosophy | 철학개념 | 고대 인도·동아시아 | phi-concept-14 | 연기 |
| philosophy | 철학개념 | 고대 인도·동아시아 | phi-concept-15 | 무상 |
| philosophy | 철학개념 | 고대 인도·동아시아 | phi-concept-16 | 무아 |
| philosophy | 철학개념 | 고대·근대 | phi-concept-17 | 실체 |
| philosophy | 철학개념 | 근대 | phi-concept-18 | 방법적 회의 |
| philosophy | 철학개념 | 근대·현대 | phi-concept-22 | 자율 |
| philosophy | 철학개념 | 근대·현대 | phi-concept-23 | 공리 |
| philosophy | 철학개념 | 근대·현대 | phi-concept-24 | 소외 |
| philosophy | 철학개념 | 근대·현대 | phi-concept-25 | 변증법 |
| philosophy | 철학개념 | 현대 | phi-concept-27 | 실존 |
| philosophy | 철학개념 | 근대·현대 | phi-concept-30 | 인정 |
| philosophy | 시대별 철학사조 | 고대 | phi-v2-movement-2 | 엘레아학파 |
| philosophy | 시대별 철학사조 | 고대 후기 | phi-v2-movement-5 | 신플라톤주의 |
| philosophy | 시대별 철학사조 | 고대 동아시아 | phi-v2-movement-6 | 묵가 |
| philosophy | 시대별 철학사조 | 고대 동아시아 | phi-v2-movement-7 | 법가 |
| philosophy | 시대별 철학사조 | 고대 동아시아 | phi-v2-movement-8 | 명가 |
| philosophy | 시대별 철학사조 | 인도·동아시아 | phi-v2-movement-9 | 중관학파 |
| philosophy | 시대별 철학사조 | 인도·동아시아 | phi-v2-movement-10 | 유식학파 |
| philosophy | 시대별 철학사조 | 고대·중세 인도 | phi-v2-movement-11 | 냐야학파 |
| philosophy | 시대별 철학사조 | 고대·중세 인도 | phi-v2-movement-12 | 베단타 |
| philosophy | 시대별 철학사조 | 근세 동아시아 | phi-v2-movement-13 | 양명학 |
| philosophy | 시대별 철학사조 | 근세 동아시아 | phi-v2-movement-14 | 조선 실학 |
| philosophy | 시대별 철학사조 | 근세 유럽 | phi-v2-movement-15 | 르네상스 인문주의 |
| philosophy | 시대별 철학사조 | 근대 | phi-v2-movement-17 | 스코틀랜드 상식철학 |
| philosophy | 시대별 철학사조 | 근대·현대 | phi-v2-movement-20 | 해석학 |
| philosophy | 시대별 철학사조 | 현대 | phi-v2-movement-22 | 후기구조주의 |
| philosophy | 시대별 철학사조 | 현대 | phi-v2-movement-23 | 돌봄윤리 |
| philosophy | 철학자 | 고대 | phi-v2-person-1 | 탈레스 |
| philosophy | 철학자 | 고대 | phi-v2-person-4 | 파르메니데스 |
| philosophy | 철학자 | 고대 | phi-v2-person-5 | 엘레아의 제논 |
| philosophy | 철학자 | 고대 후기 | phi-v2-person-13 | 플로티노스 |
| philosophy | 철학자 | 고대 동아시아 | phi-v2-person-16 | 한비 |
| philosophy | 철학자 | 고대 동아시아 | phi-v2-person-17 | 공손룡 |
| philosophy | 철학자 | 인도·동아시아 | phi-v2-person-18 | 나가르주나 |
| philosophy | 철학자 | 인도·동아시아 | phi-v2-person-19 | 바수반두 |
| philosophy | 철학자 | 인도·동아시아 | phi-v2-person-20 | 샹카라 |
| philosophy | 철학자 | 고대 한국 | phi-v2-person-21 | 원효 |
| philosophy | 철학자 | 중세 한국 | phi-v2-person-22 | 지눌 |
| philosophy | 철학자 | 근세 동아시아 | phi-v2-person-23 | 왕양명 |
| philosophy | 철학자 | 근세 한국 | phi-v2-person-24 | 정약용 |
| philosophy | 철학자 | 근세 | phi-v2-person-29 | 니콜로 마키아벨리 |
| philosophy | 철학자 | 현대 | phi-v2-person-40 | 윌리엄 제임스 |
| philosophy | 철학자 | 현대 | phi-v2-person-44 | 마르틴 하이데거 |
| philosophy | 철학자 | 현대 | phi-v2-person-48 | 위르겐 하버마스 |
| philosophy | 철학개념 | 기초 | phi-v2-concept-9 | 메타윤리 |
| philosophy | 철학개념 | 여러 시대 · 형이상학 | phi-v2-concept-13 | 동일성 |
| philosophy | 철학개념 | 여러 시대 · 형이상학 | phi-v2-concept-17 | 개별자 |
| philosophy | 철학개념 | 여러 시대 · 형이상학 | phi-v2-concept-27 | 수반 |
| philosophy | 철학개념 | 근대·현대 · 심리철학 | phi-v2-concept-32 | 철학적 좀비 |
| philosophy | 철학개념 | 근대·현대 · 심리철학 | phi-v2-concept-33 | 지식 논증 |
| philosophy | 철학개념 | 여러 시대 · 형이상학 | phi-v2-concept-38 | 가능성 |
| philosophy | 철학개념 | 근대 | phi-v2-concept-42 | 모나드 |
| philosophy | 철학개념 | 근대 | phi-v2-concept-43 | 예정조화 |
| philosophy | 철학개념 | 여러 시대 · 인식론 | phi-v2-concept-45 | 믿음 |
| philosophy | 철학개념 | 여러 시대 · 인식론 | phi-v2-concept-51 | 인식적 내재주의 |
| philosophy | 철학개념 | 여러 시대 · 인식론 | phi-v2-concept-52 | 인식적 외재주의 |
| philosophy | 철학개념 | 여러 시대 · 인식론 | phi-v2-concept-57 | 해석학적 부정의 |
| philosophy | 철학개념 | 현대 · 과학철학 | phi-v2-concept-66 | 공약불가능성 |
| philosophy | 철학개념 | 현대 · 과학철학 | phi-v2-concept-68 | 과소결정 |
| philosophy | 철학개념 | 현대 · 메타윤리 | phi-v2-concept-77 | 도덕적 실재론 |
| philosophy | 철학개념 | 현대 · 메타윤리 | phi-v2-concept-78 | 도덕적 상대주의 |
| philosophy | 철학개념 | 현대 · 메타윤리 | phi-v2-concept-79 | 표현주의 |
| philosophy | 철학개념 | 현대 · 메타윤리 | phi-v2-concept-80 | 오류이론 |
| philosophy | 철학개념 | 근대·현대 · 사회철학 | phi-v2-concept-117 | 생명정치 |
| philosophy | 철학개념 | 현대 | phi-v2-concept-120 | 현상학적 환원 |
| philosophy | 철학개념 | 현대 | phi-v2-concept-125 | 지평의 융합 |
| philosophy | 철학개념 | 현대 · 언어철학 | phi-v2-concept-126 | 뜻과 지시체 |
| philosophy | 철학개념 | 현대 · 언어철학 | phi-v2-concept-127 | 기술이론 |
| philosophy | 철학개념 | 현대 · 언어철학 | phi-v2-concept-128 | 언어행위 |
| philosophy | 철학개념 | 현대 · 언어철학 | phi-v2-concept-129 | 수행문 |
| philosophy | 철학개념 | 현대 · 언어철학 | phi-v2-concept-130 | 가족유사성 |
| philosophy | 철학개념 | 현대 · 언어철학 | phi-v2-concept-131 | 규칙 따르기 |
| philosophy | 철학개념 | 여러 시대 · 미학 | phi-v2-concept-132 | 미적 경험 |
| philosophy | 철학개념 | 여러 시대 · 미학 | phi-v2-concept-137 | 저자 의도 |
| philosophy | 철학개념 | 현대 · 응용윤리 | phi-v2-concept-138 | 환경적 정의 |
| philosophy | 철학개념 | 현대 · 응용윤리 | phi-v2-concept-139 | 동물윤리 |
| philosophy | 철학개념 | 현대 · 응용윤리 | phi-v2-concept-140 | 세대 간 정의 |
| philosophy | 철학개념 | 현대 · 응용윤리 | phi-v2-concept-141 | 정보 윤리 |
| philosophy | 철학개념 | 현대 · 응용윤리 | phi-v2-concept-142 | 알고리즘 공정성 |
| english | 영단어 | 숙어 | en-v2-숙어-blow-up | blow up |
| english | 토익 LC | Part 1 | en-lc-guide-1 | 사진 묘사 듣기 |
| english | 토익 LC | Part 2 | en-lc-guide-2 | 질문과 자연스러운 응답 |
| english | 토익 LC | Part 3 | en-lc-guide-3 | 대화의 목적과 다음 행동 |
| english | 토익 LC | Part 4 | en-lc-guide-4 | 안내 방송과 전화 메시지 |
| science | 기초상식 | 물리 | sb-science-9 | 전류와 전압 |
| science | 기초상식 | 물리 | sb-science-10 | 파동과 소리 |
| science | 기초상식 | 물리 | sci-v2-basic-physics-35 | 전자기 유도 |
| business | 기초상식 | 경영의 역사 | sb-business-189 | 정보기술과 공급망 |
| business | 기초상식 | 경영의 역사 | sb-business-190 | 플랫폼과 디지털 조직 |
| business | 시대별 사조 | 경영사조 | sb-business-201 | 과학적 관리론 |
| business | 시대별 사조 | 경영사조 | sb-business-202 | 관리과정론 |
| business | 시대별 사조 | 경영사조 | sb-business-203 | 관료제론 |
| business | 시대별 사조 | 경제사조 | sb-business-211 | 중상주의 |
| business | 시대별 사조 | 경제사조 | sb-business-212 | 중농주의 |
| business | 시대별 사조 | 경제사조 | sb-business-213 | 고전학파 |
| business | 시대별 사조 | 경제사조 | sb-business-214 | 마르크스 경제학 |
| business | 시대별 사조 | 경제사조 | sb-business-215 | 한계주의와 신고전학파 |
| business | 핵심개념 | 전략 | sb-business-225 | 전략적 트레이드오프 |
| business | 핵심개념 | 마케팅 | sb-business-230 | 전환율과 실험 |
| business | 핵심개념 | 조직·인사 | sb-business-235 | 조직문화 |
| business | 핵심개념 | 회계·재무 | sb-business-236 | 재무상태표 |
| business | 핵심개념 | 회계·재무 | sb-business-237 | 손익계산서 |
| business | 핵심개념 | 운영 | sb-business-242 | 재고와 대기 |
| business | 핵심개념 | 운영 | sb-business-245 | 운영 복원력 |
| business | 핵심개념 | 창업 | sb-business-250 | 피벗과 실험 학습 |
| business | 핵심개념 | 거시경제 | sb-business-260 | 재정정책과 통화정책 |
| business | 핵심개념 | 국제경제 | sb-business-263 | 관세 |
| business | 핵심개념 | 행동경제 | sb-business-266 | 참조점과 손실회피 |
| business | 핵심개념 | 행동경제 | sb-business-270 | 확증편향과 검증 |
| business | 기초상식 | 경영의 역사 | biz-v2-history-management-20 | 지속 가능성과 경영 책임 |
| business | 핵심개념 | 운영 | biz-v2-concept-operations-12 | 관리도 |
| business | 핵심개념 | 창업 | biz-v2-concept-startup-15 | 창업 실험의 윤리 |
| business | 핵심개념 | 거시경제 | biz-v2-concept-macro-13 | 잠재생산과 산출갭 |
| business | 핵심개념 | 국제경제 | biz-v2-concept-international-06 | 자유무역협정 |
| music | 핵심개념 | 듣기와 음악 문법 | music-concept-54 | 대위법 |
| music | 핵심개념 | 듣기와 음악 문법 | music-concept-56 | 소나타 형식 |
| music | 핵심개념 | 듣기와 음악 문법 | music-concept-57 | 푸가 |
| music | 핵심개념 | 듣기와 음악 문법 | music-concept-59 | 즉흥연주 |
| music | 핵심개념 | 듣기와 음악 문법 | music-concept-60 | 편곡과 오케스트레이션 |
| music | 핵심개념 | 기보 | music-v2-concept-8 | 조표 |
| music | 핵심개념 | 기보 | music-v2-concept-10 | 이조 악기 |
| music | 핵심개념 | 음향 | music-v2-concept-11 | 진동수 |
| music | 핵심개념 | 음향 | music-v2-concept-12 | 진폭 |
| music | 핵심개념 | 음향 | music-v2-concept-16 | 평균율 |
| music | 핵심개념 | 음향 | music-v2-concept-17 | 순정률 |
| music | 핵심개념 | 음향 | music-v2-concept-18 | 잔향 |
| music | 핵심개념 | 음향 | music-v2-concept-19 | 마스킹 |
| music | 핵심개념 | 리듬·박자 | music-v2-concept-21 | 단순박자 |
| music | 핵심개념 | 리듬·박자 | music-v2-concept-23 | 혼합박자 |
| music | 핵심개념 | 리듬·박자 | music-v2-concept-25 | 폴리리듬 |
| music | 핵심개념 | 리듬·박자 | music-v2-concept-26 | 헤미올라 |
| music | 핵심개념 | 리듬·박자 | music-v2-concept-28 | 백비트 |
| music | 핵심개념 | 음계·선법 | music-v2-concept-31 | 반음계 |
| music | 핵심개념 | 음계·선법 | music-v2-concept-32 | 오음음계 |
| music | 핵심개념 | 음계·선법 | music-v2-concept-33 | 온음음계 |
| music | 핵심개념 | 음계·선법 | music-v2-concept-38 | 화성단음계 |
| music | 핵심개념 | 음계·선법 | music-v2-concept-40 | 블루 노트 |
| music | 핵심개념 | 화성 | music-v2-concept-48 | 페달 포인트 |
| music | 핵심개념 | 형식 | music-v2-concept-51 | 2부분 형식 |
| music | 핵심개념 | 형식 | music-v2-concept-52 | 3부분 형식 |
| music | 핵심개념 | 형식 | music-v2-concept-53 | 론도 |
| music | 핵심개념 | 형식 | music-v2-concept-54 | 변주곡 |
| music | 핵심개념 | 형식 | music-v2-concept-55 | 파사칼리아 |
| music | 핵심개념 | 형식 | music-v2-concept-56 | 리토르넬로 |
| music | 핵심개념 | 형식 | music-v2-concept-57 | 캐논 |
| music | 핵심개념 | 형식 | music-v2-concept-58 | 주제 변형 |
| music | 핵심개념 | 형식 | music-v2-concept-59 | 라이트모티프 |
| music | 핵심개념 | 형식 | music-v2-concept-60 | 순환 형식 |
| music | 핵심개념 | 장르 | music-v2-concept-62 | 오라토리오 |
| music | 핵심개념 | 장르 | music-v2-concept-63 | 칸타타 |
| music | 핵심개념 | 장르 | music-v2-concept-64 | 미사곡 |
| music | 핵심개념 | 장르 | music-v2-concept-65 | 레퀴엠 |
| music | 핵심개념 | 장르 | music-v2-concept-70 | 모음곡 |
| music | 핵심개념 | 연주 | music-v2-concept-73 | 테누토 |
| music | 핵심개념 | 연주 | music-v2-concept-80 | 루바토 |
| music | 핵심개념 | 제작·기술 | music-v2-concept-82 | 신호 대 잡음비 |
| music | 핵심개념 | 제작·기술 | music-v2-concept-85 | 컴프레서 |
| music | 핵심개념 | 제작·기술 | music-v2-concept-88 | 패닝 |
| music | 핵심개념 | 제작·기술 | music-v2-concept-89 | 믹싱 |
| music | 핵심개념 | 제작·기술 | music-v2-concept-90 | 마스터링 |
| music | 핵심개념 | 세계·한국 | music-v2-concept-91 | 가믈란 |
| music | 핵심개념 | 세계·한국 | music-v2-concept-95 | 장단 |
| music | 핵심개념 | 세계·한국 | music-v2-concept-96 | 시김새 |
| music | 핵심개념 | 세계·한국 | music-v2-concept-98 | 음악의 구전 |
| music | 핵심개념 | 비평·연구 | music-v2-concept-99 | 음악 분석의 근거 |
| music | 핵심개념 | 비평·연구 | music-v2-concept-100 | 악보와 연주의 차이 |
| art | 주요 인물 | 이탈리아 회화 | art-person-201 | 조토 디 본도네 |
| art | 주요 인물 | 네덜란드 회화 | art-person-208 | 렘브란트 판 레인 |
| art | 주요 인물 | 네덜란드 회화 | art-person-209 | 요하네스 베르메르 |
| art | 주요 인물 | 스페인 회화 | art-person-210 | 프란시스코 고야 |
| art | 주요 인물 | 일본 판화 | art-person-211 | 가쓰시카 호쿠사이 |
| art | 주요 인물 | 근대 프랑스 | art-person-212 | 클로드 모네 |
| art | 주요 인물 | 근대 프랑스 | art-person-214 | 빈센트 반 고흐 |
| art | 주요 인물 | 근대 프랑스 | art-person-215 | 조르주 쇠라 |
| art | 주요 인물 | 북유럽 회화 | art-person-216 | 에드바르 뭉크 |
| art | 주요 인물 | 근대 프랑스 | art-person-217 | 파블로 피카소 |
| art | 주요 인물 | 기하추상 | art-person-218 | 피트 몬드리안 |
| art | 주요 인물 | 한국 회화 | art-person-219 | 김홍도 |
| art | 주요 인물 | 매체예술 | art-person-220 | 백남준 |
| art | 핵심개념 | 보기와 만들기 | art-concept-233 | 임파스토 |
| art | 핵심개념 | 보기와 만들기 | art-concept-234 | 점묘와 분할주의 |
| art | 핵심개념 | 보기와 만들기 | art-concept-238 | 도상과 맥락 |
| art | 핵심개념 | 보기와 만들기 | art-concept-239 | 시각 분석 |
| art | 핵심개념 | 보기와 만들기 | art-concept-240 | 큐레이션 |
| art | 핵심개념 | 드로잉 | art-v2-concept-8 | 블라인드 컨투어 |
| art | 핵심개념 | 드로잉 | art-v2-concept-10 | 밑그림 |
| art | 핵심개념 | 색채 | art-v2-concept-20 | 색 관리 |
| art | 핵심개념 | 구성 | art-v2-concept-30 | 스케일의 효과 |
| art | 핵심개념 | 공간 재현 | art-v2-concept-36 | 중첩 |
| art | 핵심개념 | 공간 재현 | art-v2-concept-37 | 단축법 |
| art | 핵심개념 | 공간 재현 | art-v2-concept-38 | 등축 투상 |
| art | 핵심개념 | 공간 재현 | art-v2-concept-39 | 다시점 구성 |
| art | 핵심개념 | 공간 재현 | art-v2-concept-40 | 평면성과 깊이 |
| art | 핵심개념 | 재료·회화 | art-v2-concept-41 | 유화 |
| art | 핵심개념 | 재료·회화 | art-v2-concept-42 | 수채화 |
| art | 핵심개념 | 재료·회화 | art-v2-concept-45 | 아크릴 물감 |
| art | 핵심개념 | 재료·회화 | art-v2-concept-47 | 글레이징 |
| art | 핵심개념 | 재료·회화 | art-v2-concept-48 | 스컴블링 |
| art | 핵심개념 | 판화 | art-v2-concept-51 | 볼록판화 |
| art | 핵심개념 | 판화 | art-v2-concept-53 | 에칭 |
| art | 핵심개념 | 판화 | art-v2-concept-54 | 드라이포인트 |
| art | 핵심개념 | 판화 | art-v2-concept-57 | 스텐실 |
| art | 핵심개념 | 판화 | art-v2-concept-60 | 판화의 반전 |
| art | 핵심개념 | 조각·공간 | art-v2-concept-61 | 환조 |
| art | 핵심개념 | 조각·공간 | art-v2-concept-62 | 부조 |
| art | 핵심개념 | 조각·공간 | art-v2-concept-63 | 조각과 소조 |
| art | 핵심개념 | 조각·공간 | art-v2-concept-65 | 로스트왁스 |
| art | 핵심개념 | 조각·공간 | art-v2-concept-67 | 아상블라주 |
| art | 핵심개념 | 조각·공간 | art-v2-concept-69 | 장소특정성 |
| art | 핵심개념 | 사진·미디어 | art-v2-concept-71 | 사진의 노출 |
| art | 핵심개념 | 사진·미디어 | art-v2-concept-74 | 포토몽타주 |
| art | 핵심개념 | 사진·미디어 | art-v2-concept-77 | 인터랙티브 아트 |
| art | 핵심개념 | 사진·미디어 | art-v2-concept-78 | 제너러티브 아트 |
| art | 핵심개념 | 사진·미디어 | art-v2-concept-80 | 인터페이스의 미학 |
| art | 핵심개념 | 해석·비평 | art-v2-concept-82 | 형식주의적 분석 |
| art | 핵심개념 | 해석·비평 | art-v2-concept-85 | 탈식민적 읽기 |
| art | 핵심개념 | 해석·비평 | art-v2-concept-86 | 작가 의도와 수용 |
| art | 핵심개념 | 해석·비평 | art-v2-concept-87 | 진품성과 귀속 |
| art | 핵심개념 | 해석·비평 | art-v2-concept-90 | 비평의 주장과 증거 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-91 | 보존과 복원 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-92 | 가역성 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-93 | 예방 보존 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-94 | 내광성 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-95 | 전시 동선 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-96 | 작품 캡션 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-97 | 화이트 큐브 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-98 | 미술관과 시장 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-99 | 접근 가능한 전시 |
| art | 핵심개념 | 전시·보존 | art-v2-concept-100 | 작품 연구의 질문 |
| art | 주요 인물 | 북유럽 회화 | art-v2-person-22 | 히에로니무스 보스 |
| art | 주요 인물 | 북유럽 판화 | art-v2-person-24 | 알브레히트 뒤러 |
| art | 주요 인물 | 이탈리아 회화 | art-v2-person-26 | 틴토레토 |
| art | 주요 인물 | 스페인 회화 | art-v2-person-27 | 엘 그레코 |
| art | 주요 인물 | 플랑드르 회화 | art-v2-person-28 | 페테르 파울 루벤스 |
| art | 주요 인물 | 스페인 회화 | art-v2-person-29 | 디에고 벨라스케스 |
| art | 주요 인물 | 고전주의 회화 | art-v2-person-30 | 니콜라 푸생 |
| art | 주요 인물 | 이탈리아 회화 | art-v2-person-31 | 파올로 베로네세 |
| art | 주요 인물 | 18세기 프랑스 | art-v2-person-32 | 장 오노레 프라고나르 |
| art | 주요 인물 | 18세기 프랑스 | art-v2-person-33 | 자크루이 다비드 |
| art | 주요 인물 | 19세기 프랑스 | art-v2-person-34 | 장 오귀스트 도미니크 앵그르 |
| art | 주요 인물 | 19세기 프랑스 | art-v2-person-35 | 외젠 들라크루아 |
| art | 주요 인물 | 독일 회화 | art-v2-person-36 | 카스파르 다비트 프리드리히 |
| art | 주요 인물 | 19세기 프랑스 | art-v2-person-39 | 오노레 도미에 |
| art | 주요 인물 | 근대 프랑스 | art-v2-person-40 | 에두아르 마네 |
| art | 주요 인물 | 근대 프랑스 | art-v2-person-47 | 폴 고갱 |
| art | 주요 인물 | 조각 | art-v2-person-49 | 오귀스트 로댕 |
| art | 주요 인물 | 조각 | art-v2-person-50 | 카미유 클로델 |
| art | 주요 인물 | 중부유럽 회화 | art-v2-person-51 | 구스타프 클림트 |
| art | 주요 인물 | 중부유럽 회화 | art-v2-person-52 | 에곤 실레 |
| art | 주요 인물 | 근대 프랑스 | art-v2-person-53 | 앙리 마티스 |
| art | 주요 인물 | 근대 프랑스 | art-v2-person-54 | 앙드레 드랭 |
| art | 주요 인물 | 기하추상 | art-v2-person-62 | 카지미르 말레비치 |
| art | 주요 인물 | 매체예술 | art-v2-person-63 | 마르셀 뒤샹 |
| art | 주요 인물 | 조각 | art-v2-person-64 | 장 아르프 |
| art | 주요 인물 | 전후 추상 | art-v2-person-74 | 빌렘 더 쿠닝 |
| art | 주요 인물 | 조각 | art-v2-person-77 | 루이즈 부르주아 |
| art | 주요 인물 | 전후 추상 | art-v2-person-78 | 애그니스 마틴 |
| art | 주요 인물 | 한국 회화 | art-v2-person-79 | 김환기 |
| art | 주요 인물 | 한국 회화 | art-v2-person-80 | 이우환 |
| film | 주요 인물 | 할리우드 서사 | film-person-170 | 알프레드 히치콕 |
| film | 핵심개념 | 영화 언어 | film-concept-200 | 영화 비평 쓰기 |
| film | 주요 인물 | 이탈리아 영화 | film-v2-person-48 | 페데리코 펠리니 |
| film | 주요 인물 | 장르·스타일 | film-v2-person-52 | 세르조 레오네 |
| film | 주요 인물 | 남아시아 영화 | film-v2-person-59 | 사티야지트 레이 |
| film | 주요 인물 | 남아시아 영화 | film-v2-person-60 | 리트윅 가탁 |
| film | 주요 인물 | 아랍 영화 | film-v2-person-61 | 유세프 샤힌 |
| film | 주요 인물 | 아프리카 영화 | film-v2-person-62 | 우스만 셈벤 |
| film | 주요 인물 | 라틴아메리카 영화 | film-v2-person-63 | 글라우베르 로샤 |
| film | 주요 인물 | 독일 영화 | film-v2-person-66 | 빔 벤더스 |
| film | 주요 인물 | 미국 작가영화 | film-v2-person-70 | 스탠리 큐브릭 |
| film | 주요 인물 | 이란 영화 | film-v2-person-76 | 아바스 키아로스타미 |
| film | 주요 인물 | 동아시아 영화 | film-v2-person-77 | 왕가위 |
| film | 주요 인물 | 동아시아 영화 | film-v2-person-78 | 허우샤오셴 |

## 평가 보완 파일 작성 결과

- `src/data/science/assessmentFinal.ts`: 과학 미평가3항목×2문항=6문항.
- `src/data/business/assessmentFinal.ts`: 경영 미평가27항목×2문항=54문항.
- 각 개념의 오개념3개를 직접 작성했다. 같은 주제의 올바른 이해와 오류 찾기를 구분하며, 모든 보기별 해설을 제공한다.
- factory를 기존 문제 배열에 연결한 시뮬레이션에서 과학·경영의 직접평가 불가 학습항목0개를 확인했다. 인덱스 통합은 루트 담당자 소유이므로 이 작업에서는 수정하지 않았다.
- 영어 `blow up`의 예문은 모두 `blew up`이다. 불규칙 활용 목록에 blow→blew/blown이 없어 빈칸 모드 생성이 실패하고, 세 모드 동시지원 검사에서 전체 항목이 제외된다. 단어 데이터가 부족한 문제가 아니다.

### 추가 대조한 1차 출처

- OpenStax, Faraday’s Law of Induction: Lenz’s Law — https://openstax.org/books/college-physics/pages/23-2-faradays-law-of-induction-lenzs-law : 선속 변화율·렌츠 법칙의 방향.
- NIST/SEMATECH e-Handbook, Variables Control Charts — https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm : 관리한계와규격한계 구별, 한계 안 연속패턴도 검토.
- European Commission, Preferential rules of origin — https://taxation-customs.ec.europa.eu/customs/rules-origin-goods/preferential-rules-origin_en : 특혜 적용에 해당 원산지 조건이 필요함.
- WTO, Scope of Regional Trade Agreements — https://www.wto.org/english/tratop_e/region_e/scope_rta_e.htm : 상품 외 서비스·투자 등 협정 범위가 존재함.

위 페이지들은 검색 결과뿐 아니라 본문도 열어 대조했다. 문항은 학습용 자체 제작이며 기관의 공식 시험 문항이 아니다.

## 경영 세부분류 사례 문제은행 최종 보완 (2026-12-04)

`src/data/business/bankExpansionFinal.ts`의 `businessBankExpansionQuestions(topics)`에 독립적으로 작성한 가상 사례 218문항을 추가했다. 기존 학습 요약을 다시 묻는 대신 조건 변화, 비교 판단, 간단한 계산과 의사결정을 평가한다. 각 문항은 해당 학습 항목을 연결하고 네 보기의 근거를 각각 제공한다. 실제 기출이나 실재 기업 사례로 표시하지 않는다.

| 분류 | 이번 자체 제작 추가 | 통합 시 문제은행 | 목표 |
|---|---:|---:|---:|
| 경영사조 | 2 | 101 | 100 |
| 경제사조 | 6 | 101 | 100 |
| 전략 | 20 | 100 | 100 |
| 마케팅 | 16 | 100 | 100 |
| 조직·인사 | 18 | 101 | 100 |
| 회계·재무 | 20 | 102 | 100 |
| 운영 | 30 | 102 | 100 |
| 창업 | 16 | 102 | 100 |
| 미시경제 | 12 | 102 | 100 |
| 거시경제 | 26 | 101 | 100 |
| 국제경제 | 28 | 102 | 100 |
| 행동경제 | 24 | 101 | 100 |

검증: 218개 고유 ID와 고유 문제문장, 각 4개 보기·보기별 해설, 정답 전문 노출 없음, 실제 topic 제목·그룹 조회 성공. 정답 위치 분포는 54 / 56 / 55 / 53이다. 12개 그룹 모두 세 가지 시드에서 20개의 서로 다른 학습 항목으로 세트를 구성했다. TypeScript 검사도 통과했다. 기존 인덱스 파일은 이 담당 작업에서 수정하지 않았으며 통합 담당자가 연결한다.
