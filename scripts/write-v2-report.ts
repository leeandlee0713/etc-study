import {readFileSync,writeFileSync} from 'node:fs';
import {topics,questions} from '../src/data';
import {koreanCoverage} from '../src/data/korean';
import {historyCoverage} from '../src/data/history';
import {articleSources} from '../src/data/articleSources';
import {toeicRCBank} from '../src/data/english/toeicRC';
const audit=JSON.parse(readFileSync('qa/v2-audit.json','utf8'));
const table=(h:string[],rows:any[][])=>'| '+h.join(' | ')+' |\n| '+h.map(()=> '---').join(' | ')+' |\n'+rows.map(r=>'| '+r.map(x=>String(x).replaceAll('|','/')).join(' | ')+' |').join('\n');
const countReport=readFileSync('qa/V2-COUNTS.md','utf8');
const bankShort=audit.banks.filter((r:any)=>r.status==='미달');
const mainShort=bankShort.filter((r:any)=>r.group==='전체');
const actualCases=topics.filter(t=>t.subject==='business'&&t.applicationKind==='documented').length;
const own=questions.filter(q=>q.subject==='korean'&&q.section==='논리학');
const rcQuestions=toeicRCBank.reduce((sum,unit)=>sum+unit.questions.length,0);
const articles=Object.entries(articleSources.reduce((out,a)=>{out[a.group]??={individual:0,list:0};out[a.group][a.fallback?'list':'individual']++;return out;},{} as Record<string,{individual:number;list:number}>));
const changes=[
 ['과학·경영경제','중복 예문 버튼을 제거하고 적용 사례를 본문 한 줄로 분리. 실제 자료와 설명용 예시는 라벨로 구분.'],
 ['국어 어휘','기본·문학·고급 유의어·관용 표현으로 분리. 뜻·쉬운 말·유의어 차이·일상/칼럼 예문 표시.'],
 ['영어 빈칸','동사 활용·품사를 같은 조건으로 맞춤. 82개 활용 문항 검사, 정답만 대문자였던436개 수정, 모든1800개 어휘 출제 가능.'],
 ['국어 채점','NFKC 정규화 후 띄어쓰기·문장부호 무시, 등록된 허용 답안 인정, 첫 오답에 초성 힌트 한 번.'],
 ['논리학','공식 대조 기출·자체 제작·사용자 등록을 구분. PDF 첨부와 문항 직접 입력 지원. 같은 조건 시나리오는 세트당 한 번.'],
 ['역사','선사·기원부터 정렬, 사료 유형 표시, 한국사 시대 오류 수정. 기본연표와 변곡점의 설명 분리. 획일적 적용 문장 제거.'],
 ['예술·건축 인물','대표 작업·기법·영향과 생애·시대를 분리. 본인의 작품이 아닌 사진은 관련 이미지로 명시.'],
 ['출제','같은 세부분야·시대·난이도 안에서 오답 구성. 풀이 방향 전환과 해설 정렬, 정답 위치 섞기. 최근 논리 지문도 반복 우선순위를 낮춤. 지적된5문항의 무관한 보기와 길이 편향 수정.'],
 ['토익','LC 보기 공개 시점 변경, Part2 3보기. RC 5유형×2묶음, 근거 하이라이트·유형별 점수.'],
 ['완료·복습','힌트 없이 2회 정답이면 자동 완료. 기존 체크는 스스로 완료로 보존. 약점과 1·3·7일 복습 일정.'],
 ['추가 정리','영어 단어 카드의 반복 공통 설명을 목록 안내로 통합. 모바일 제목 줄바꿈과 대규모 문제은행 초기화 지연 수정. 복수 인물에 공통인 모호한 단서 제외, 논리 기호 구별 복원, 빈칸 뒤 정답 반복 제거.']
];
const apiRows=[
 ['/api/fresh-articles','동일 사이트의 Cloudflare Worker 핸들러로 배포. 별도 DB·함수 호스팅 가입 없이 이 경로를 사용. 운영 API에서 RSS3개 그룹의 기사 메타데이터67건 응답 확인. 캐시 보완 배포의 최종 결과는 채팅에 보고.'],
 ['RSS','법률신문·이동진 공식 블로그·ZDNet Korea·Inside World Football 피드를 우선 조회. 필자·주제와 도메인 검증 후 수록.'],
 ['네이버 검색','NAVER_CLIENT_ID + NAVER_CLIENT_SECRET. 국내 매체의 뉴스 검색에 사용.'],
 ['Brave 검색','BRAVE_SEARCH_API_KEY. RSS 없는 국내·영문 매체 검색 대안. 결과 저장이 허용되는 이용 조건 필요.'],
 ['Google 기존 계정 호환','GOOGLE_SEARCH_API_KEY + GOOGLE_SEARCH_ENGINE_ID. 신규 고객 가입 종료, 기존 고객도 2027-01-01 전 대체 필요.'],
 ['키 미설정','RSS만 사용. 나머지 매체는 저장된 추천 풀로 자동 전환.'],
 ['캐시','공개 기사 메타데이터를 ARTICLE_CACHE R2 객체에 저장, expiresAt 기준6시간 재사용. 학습 기록·사용자 본문·첨부파일은 브라우저에만 저장. 로컬에서는 메모리/Edge Cache 대체.'],
 ['저장 범위','제목·주소·출처·가능한 게시일만 추가. 검색 스니펫은 검증 중에만 쓰고 응답·보관 대상에서 제외.'],
 ['게시일','검색 결과에 확정 게시일이 없으면 빈 값으로 유지. 수집일을 게시일로 바꾸지 않음.'],
 ['추천','다른 글 횟수 제한 없음. 아직 노출되지 않은 글 우선, URL 중복 제거, 추가 후 24시간 라벨.']
];
const qaRows=[
 ['정렬·간격','기존 토큰과 공통 컴포넌트 유지. 모바일 RC 표와 카드 확인.'],
 ['대비','10개 테마 본문 최소13.63:1, 보조문자 최소5.20:1, 주요 버튼 최소6.05:1.'],
 ['반응형','375/768/1440px iframe으로 확인. 문서 가로 넘침 없음(내부 유효폭360/753/1425px).'],
 ['최종 화면 재접속','마지막 추가 점검은 브라우저 연결 시간 초과로 수행하지 못함. 앞선 화면 확인과 최종 코드 자동 검사를 구분해 기록.'],
 ['줄바꿈','모바일 제목 keep-all 적용. 가로 스크롤은 카테고리·필터에 한정.'],
 ['상태','로딩·빈 목록·저장 오류·갱신 실패·이미지 대체 UI 유지.'],
 ['키보드·모션','Radix 대화상자/탭·포커스 링 유지, reduced-motion 지원, 550ms 테마 전환 유지.'],
 ['데이터 호환','기존 v1 JSON과 저장 키 유지. 이전 수동 완료·기록·첨부 자료 보존 검사.'],
 ['자동 검사',`학습ID 누락 ${audit.missingLegacy.length}개, 표본 출제 ${audit.totals.testedForms}형 검사, 남은 자동검토 항목 ${audit.issues.length}개.`]
];
const limits=[
 '이 보고서는 2026-12-04 최종 보완 코드의 수록량과 검증 결과입니다. 같은 기존 사이트에 배포하는 전체 소스에 포함됩니다.',
 `전체 학습 카드 ${topics.length}개 중 퀴즈 평가 연결 ${audit.totals.assessableTopics}개, 연결 누락 ${audit.totals.unassessableTopics.length}개입니다. 같은 역사 사건의 여러 연표와 논리 이론의 연계 문제는 자동 완료 기록을 공유합니다.`,
 `일반 전체 분류 중 문제은행100개 미달 ${mainShort.length}개. 모든 세부 필터까지 좁히면100개 미만인 조합 ${bankShort.length}개가 있으며 아래 전체 표에 수량을 그대로 기록했습니다. 시대·난이도를 바꾼 오답으로 채우지 않았습니다.`,
 '한 세트의 같은 학습 항목·문법 주제·논리 시나리오 중복을 막습니다. 자료가 적은 세부 필터는 전체 분류를 이용하도록 표시합니다. 오답만 복습할 때에는 남은 항목 수만큼 출제합니다.',
 `논리학 공식 PDF의 문항 본문까지 대조한 기출은 ${koreanCoverage.logic.verifiedPastExamQuestions}개입니다. 수록 논리 ${own.length}문항은 자체 제작입니다. 사용자 첨부는 공식 대조 전으로 별도 표시합니다.`,
 `논리학 난이도별 문제은행: ${audit.logicByDifficulty.map((row:any)=>`${row.difficulty} ${row.questions}/100문항 (${row.status})`).join(', ')}. 전체 합계와 난이도별 목표를 각각 검사했습니다.`,
 `경영경제 ${topics.filter(t=>t.subject==='business').length}항목 중 공식 원문을 연결한 실제 사례 ${actualCases}개입니다. 이 문단의 실제 사례와 퀴즈용 가상 조건은 구분합니다.`,
 '기사 전체 매체의 최신 검색은 서버 키가 설정되어야 합니다. RSS 없는 매체의 실시간 갱신을 키 없이 완료했다고 표시하지 않습니다.',
 '사이트의 현재 접근 설정은 공개 상태를 유지했습니다. 개인 기록은 브라우저에만 있으며 PIN은 화면 잠금입니다. JSON 백업은 다른 기기 이동과 장기 보관에 필요합니다.'
];
const document='# ETC STUDY 2차 보완 보고서\n\n'+
 '검사한 작업본의 데이터와 출제 엔진을 실행하여 산출한 수량입니다. 학습 방향 전환이나 정답 위치만 바꾸어 문항 수를 추가하지 않습니다. 동일 사건의 국가·대륙 재분류는 전체 카드 수와 고유 사건 수를 나누어 표시합니다.\n\n'+
 table(['전체 학습 카드','수록 평가 문항(RC 포함)','일반 문제은행 앵커(RC 제외)','역사 고유 사건'],[[topics.length,questions.length+rcQuestions,audit.totals.validBankAnchors,historyCoverage.uniqueEvents]])+'\n\n## 완료 범위와 제한\n\n'+limits.map(x=>'- '+x).join('\n')+'\n\n'+countReport.replace(/^# .+\n/,'')+'\n\n## 토익 별도 문제은행\n\n'+table(['영역','실제','목표','한 세트'],[[...['LC Part1·2·3·4','각40문항','각40문항','각2문항, 총8']],['RC Part5','80문항','80문항','2문항'],['RC Part6','20지문·80문항','20지문','2지문·8문항'],['RC Part7 단일','35지문·105문항','30지문','2지문·6문항'],['RC Part7 이중','10묶음·40문항','10묶음','2묶음·8문항'],['RC Part7 삼중','10묶음·50문항','10묶음','2묶음·10문항']])+'\n\nRC 전체355문항, 일반 세트는10묶음·34문항입니다. 정답 근거422개를 지문 문자열과 대조합니다. 모든 문제는 학습용 자체 제작이며 ETS 기출이 아닙니다.\n\n## G 수정·삭제 항목\n\n'+table(['영역','변경'],changes)+'\n\n## 실시간 기사 작동 조건\n\n'+table(['항목','조건'],apiRows)+'\n\n서버 환경변수에만 키를 넣습니다. 프런트엔드 번들·localStorage·소스 ZIP에는 키가 없습니다. 키를 설정한 뒤에는 기존6시간 캐시가 만료되면 새 조회에 반영됩니다.\n\n공식 문서: [네이버 뉴스 API](https://developers.naver.com/docs/serviceapi/search/news/news.md), [Brave 검색 API](https://api-dashboard.search.brave.com/documentation/services/web-search), [Google API 지원 종료 안내](https://developers.google.com/custom-search/v1/overview).\n\n## 기존 검증 링크 풀\n\n'+table(['그룹','개별 글','대체 목록'],articles.map(([g,n])=>[g,n.individual,n.list]))+'\n\n## 최종 디자인·동작 QA\n\n'+table(['점검','결과'],qaRows)+'\n\n## 자동 검사 미해결 항목\n\n'+(audit.issues.length?audit.issues.map((x:string)=>'- '+x).join('\n'):'검사에서 발견된 미해결 항목 없음. 미달 수량은 위의 표에서 별도로 공개합니다.')+'\n';
writeFileSync('public/ETC-STUDY-v2-report.md',document);
writeFileSync('qa/V2-REPORT.md',document);
console.log({topics:topics.length,authored:questions.length,actualCases,mainShort:mainShort.length,subgroupShort:bankShort.length,logic:own.length});
