import {josa} from '../../lib/korean';
import type {KoreanQuestion,LogicDifficulty} from './model';

type State=number[];
type Test=(state:State)=>boolean;
type Rule={text:string;test:Test};
type Fact=Rule&{key:string};
type Scenario={id:string;title:string;intro:string;kind:'boolean'|'order'|'matching';names:string[];roles?:string[];rules:Rule[];difficulty:LogicDifficulty;theory:number[];explain:string};
const rule=(text:string,test:Test):Rule=>({text,test});
const bool=(id:string,title:string,names:string[],rules:Rule[],explain:string,theory:number[]=[11,15,43,56],difficulty:LogicDifficulty='기초'):Scenario=>({id,title,names,rules,explain,theory,difficulty,kind:'boolean',intro:'각 항목은 성립하거나 성립하지 않는다. 아래 조건 이외의 사실은 가정하지 않는다. “또는”은 따로 정하지 않으면 적어도 하나라는 뜻이다.'});
const order=(id:string,title:string,names:string[],rules:Rule[],explain:string):Scenario=>({id,title,names,rules,explain,difficulty:'LEET형',kind:'order',theory:[35,34,59,60],intro:`${names.join('·')}의 ${names.length}개 작업을 1~${names.length}번에 하나씩 배치한다. 같은 작업을 두 번 배치하지 않는다.`});
const matching=(id:string,title:string,names:string[],roles:string[],rules:Rule[],explain:string):Scenario=>({id,title,names,roles,rules,explain,difficulty:'LEET형',kind:'matching',theory:[36,34,61],intro:`${names.join('·')}에 ${josa(roles.join('·'),'을/를')} 하나씩 배정한다. 같은 항목을 둘에게 배정하지 않는다.`});
const count=(s:State,ids:number[]=s.map((_,i)=>i))=>ids.reduce((n,i)=>n+s[i],0);
const xor=(a:number,b:number)=>a+b===1;

const scenarios:Scenario[]=[
 bool('access-chain','자료실 이용 조건',['예약','회원 확인','출입 허가','임시 폐쇄'],[
  rule('예약이 성립하면 회원 확인도 성립한다.',s=>!s[0]||!!s[1]),
  rule('회원 확인이 성립하면 출입 허가도 성립한다.',s=>!s[1]||!!s[2]),
  rule('예약과 임시 폐쇄는 동시에 성립하지 않는다.',s=>!(s[0]&&s[3]))
 ],'예약에서 회원 확인을 거쳐 출입 허가까지 이어지는 두 조건을 연결한다. 허가가 있다는 사실만으로 예약을 역으로 확정하지 않는다.'),
 bool('park-program','공원 프로그램 선택',['산책','관찰','해설','실습'],[
  rule('산책과 관찰 중 정확히 하나가 성립한다.',s=>xor(s[0],s[1])),
  rule('산책이 성립하면 해설도 성립한다.',s=>!s[0]||!!s[2]),
  rule('관찰이 성립하면 실습도 성립한다.',s=>!s[1]||!!s[3])
 ],'산책과 관찰을 한 갈래씩 검토한다. 어느 갈래에서도 해설과 실습이 모두 빠지는 상태는 만들 수 없다.',[10,34,38,48]),
 bool('cafe-receipt','카페 주문 처리',['주문 접수','주문표 발행','결제 확인','결제 취소'],[
  rule('주문 접수와 주문표 발행은 함께 성립하거나 함께 성립하지 않는다.',s=>s[0]===s[1]),
  rule('주문표 발행이 성립하면 결제 확인도 성립한다.',s=>!s[1]||!!s[2]),
  rule('결제 확인과 결제 취소는 동시에 성립하지 않는다.',s=>!(s[2]&&s[3]))
 ],'접수와 발행은 같은 값을 갖지만 결제 확인은 따로 성립할 수도 있다. 접수에서 확인으로 이어지는 경로와 취소의 배타 조건을 함께 적용한다.',[14,11,15,56]),
 bool('lunch-pairs','점심 메뉴 구성',['국','밥','빵','과일'],[
  rule('네 항목 중 정확히 두 항목이 성립한다.',s=>count(s)===2),
  rule('국이 성립하면 밥도 성립한다.',s=>!s[0]||!!s[1]),
  rule('밥과 빵은 동시에 성립하지 않는다.',s=>!(s[1]&&s[2]))
 ],'국을 포함하면 두 칸을 국과 밥이 모두 차지한다. 국이 없는 경우는 남은 메뉴끼리 따로 조합하되 밥과 빵을 함께 넣지 않는다.',[49,11,34,56]),
 bool('book-routes','도서 신청 경로',['온라인 신청','방문 신청','본인 확인','대출 등록'],[
  rule('온라인 신청과 방문 신청 중 적어도 하나는 성립한다.',s=>!!s[0]||!!s[1]),
  rule('온라인 신청이 성립하면 본인 확인도 성립한다.',s=>!s[0]||!!s[2]),
  rule('본인 확인이 성립하면 대출 등록도 성립한다.',s=>!s[2]||!!s[3])
 ],'온라인 경로에서는 대출 등록까지 따라온다. 온라인 신청이 없으면 처음 조건 때문에 방문 신청이 있어야 한다.',[9,11,15,38]),
 bool('switch-interlock','서로 연결된 스위치',['주전원','예비전원','송신기','수신기'],[
  rule('주전원과 예비전원은 동시에 성립하지 않는다.',s=>!(s[0]&&s[1])),
  rule('송신기가 성립하면 주전원도 성립한다.',s=>!s[2]||!!s[0]),
  rule('수신기가 성립하면 예비전원도 성립한다.',s=>!s[3]||!!s[1])
 ],'송신기와 수신기가 함께 켜지면 서로 양립할 수 없는 두 전원이 모두 필요해진다. 두 전원이 모두 꺼진 경우도 별도로 허용된다.',[11,21,33,56]),
 bool('session-backup','강연 안내 체계',['강연 개최','문자 안내','게시판 안내','참가 확인'],[
  rule('강연 개최가 성립하면 문자 안내 또는 게시판 안내가 성립한다.',s=>!s[0]||!!s[1]||!!s[2]),
  rule('문자 안내는 성립하지 않는다.',s=>!s[1]),
  rule('게시판 안내가 성립하면 참가 확인도 성립한다.',s=>!s[2]||!!s[3])
 ],'문자 안내가 없으므로 개최 시 필요한 안내는 게시판 쪽이어야 한다. 이 사실과 게시판 안내의 후속 조건을 연결한다.',[9,11,17,38]),
 bool('club-vote','동아리의 소규모 행사',['토론','전시','영화','공연'],[
  rule('네 항목 중 성립하는 항목은 많아야 두 개이다.',s=>count(s)<=2),
  rule('토론과 전시가 모두 성립하거나 영화가 성립한다.',s=>(!!s[0]&&!!s[1])||!!s[2]),
  rule('공연이 성립하면 토론도 성립한다.',s=>!s[3]||!!s[0])
 ],'토론과 전시를 함께 고르는 갈래는 이미 두 칸을 사용한다. 영화 갈래와 공연의 동반 조건을 따로 대입하여 정원 초과 여부를 본다.',[8,9,34,49]),
 bool('weather-plan','체험학습의 두 경로',['야외 활동','실내 활동','버스 이용','도보 이동'],[
  rule('야외 활동과 실내 활동 중 적어도 하나는 성립한다.',s=>!!s[0]||!!s[1]),
  rule('야외 활동과 버스 이용의 성립 여부는 같다.',s=>s[0]===s[2]),
  rule('실내 활동이 성립하면 도보 이동은 성립하지 않는다.',s=>!s[1]||!s[3])
 ],'야외 활동이 없는 갈래에서는 실내 활동이 필요하며 도보 이동은 빠진다. 버스 이용과 야외 활동의 동치를 양방향으로 사용할 수 있다.',[14,15,34,38]),
 bool('printing-jobs','인쇄 작업 승인',['긴급 인쇄','담당자 승인','외주 인쇄','인쇄 실시'],[
  rule('긴급 인쇄가 성립하면 담당자 승인도 성립한다.',s=>!s[0]||!!s[1]),
  rule('외주 인쇄가 성립하면 담당자 승인은 성립하지 않는다.',s=>!s[2]||!s[1]),
  rule('인쇄 실시가 성립하면 긴급 인쇄 또는 외주 인쇄가 성립한다.',s=>!s[3]||!!s[0]||!!s[2])
 ],'긴급과 외주를 함께 가정하면 담당자 승인과 그 부정이 동시에 필요하다. 인쇄 실시가 있을 때 가능한 경로를 두 갈래로 나눈다.',[11,15,33,56]),
 bool('safe-unlock','보관함의 잠금 해제',['잠금 해제','번호 일치','카드 확인','물품 수령'],[
  rule('잠금 해제는 번호 일치와 카드 확인이 모두 성립할 때, 그리고 그때만 성립한다.',s=>s[0]===Number(!!s[1]&&!!s[2])),
  rule('물품 수령이 성립하면 잠금 해제도 성립한다.',s=>!s[3]||!!s[0])
 ],'번호와 카드는 둘 다 필요한 조건이다. 물품 수령은 잠금 해제를 거쳐 이 두 조건까지 요구하지만 잠금을 열었다고 반드시 수령한 것은 아니다.',[8,12,13,14]),
 bool('review-stop','원고 검토와 중단',['오류 발견','수정 요청','게시 보류','작성자 통지'],[
  rule('오류 발견이 성립하면 수정 요청도 성립한다.',s=>!s[0]||!!s[1]),
  rule('수정 요청이 성립하면 게시 보류 또는 작성자 통지가 성립한다.',s=>!s[1]||!!s[2]||!!s[3]),
  rule('게시 보류와 작성자 통지는 동시에 성립하지 않는다.',s=>!(s[2]&&s[3]))
 ],'수정 요청 뒤의 두 조치는 적어도 하나이면서 동시에 둘은 불가능하다. 따라서 요청이 있으면 두 조치 중 정확히 하나가 뒤따른다.',[9,10,11,48]),
 bool('gift-box','선물 꾸러미 조건',['공책','연필','지우개','자'],[
  rule('공책이 성립하거나 연필이 성립하지 않는다.',s=>!!s[0]||!s[1]),
  rule('연필과 지우개의 성립 여부는 같다.',s=>s[1]===s[2]),
  rule('지우개가 성립하면 자도 성립한다.',s=>!s[2]||!!s[3])
 ],'첫 조건은 연필이 있으면 공책도 있다는 뜻이다. 연필과 지우개를 한 쌍으로 보고 자가 따라오는 경로를 연결한다.',[14,15,45,47]),
 bool('two-rules','소모임의 활동 조합',['낭독','감상','질문','발표'],[
  rule('낭독과 감상 중 정확히 하나가 성립한다.',s=>xor(s[0],s[1])),
  rule('질문과 발표 중 정확히 하나가 성립한다.',s=>xor(s[2],s[3])),
  rule('감상이 성립하면 질문도 성립한다.',s=>!s[1]||!!s[2])
 ],'두 쌍에서 하나씩 고르므로 총 네 조합을 먼저 적을 수 있다. 그중 감상과 발표가 만나는 조합을 마지막 조건으로 제외한다.',[10,34,48,63]),
 bool('delivery-proof','배송 확인 서류',['발송','송장 발행','수령 확인','반송'],[
  rule('발송이 성립하면 송장 발행도 성립한다.',s=>!s[0]||!!s[1]),
  rule('수령 확인이 성립하면 발송도 성립한다.',s=>!s[2]||!!s[0]),
  rule('반송과 수령 확인 중 정확히 하나가 성립한다.',s=>xor(s[3],s[2]))
 ],'수령 확인에서 발송을 거쳐 송장으로 이어지는 조건을 먼저 표시한다. 반송과 수령 확인의 관계는 방향이 없는 배타적 선택이다.',[11,15,17,48]),
 bool('science-board','과학 게시판의 구성',['실험 사진','결과 표','해석 글','자료 출처'],[
  rule('실험 사진과 결과 표 중 적어도 하나가 성립한다.',s=>!!s[0]||!!s[1]),
  rule('실험 사진이 성립하면 해석 글도 성립한다.',s=>!s[0]||!!s[2]),
  rule('결과 표가 성립하면 해석 글도 성립한다.',s=>!s[1]||!!s[2]),
  rule('해석 글이 성립하면 자료 출처도 성립한다.',s=>!s[2]||!!s[3])
 ],'처음의 두 선택지 어느 쪽에서도 해석 글이 필요하다. 따라서 해석 글과 자료 출처는 처음부터 확정되지만 사진과 표를 둘 다 요구하지는 않는다.',[9,11,17,38]),

 bool('research-budget','복합 연구 예산',['현장 조사','면담','설문','자료 분석','시각화','장비 구입','보조 인력'],[
  rule('일곱 사업 중 정확히 네 개를 시행한다.',s=>count(s)===4),
  rule('현장 조사를 시행하면 면담과 자료 분석도 시행한다.',s=>!s[0]||!!s[1]&&!!s[3]),
  rule('설문과 장비 구입 중 정확히 하나를 시행한다.',s=>xor(s[2],s[5])),
  rule('시각화와 보조 인력은 동시에 시행하지 않는다.',s=>!(s[4]&&s[6])),
  rule('면담을 시행하지 않으면 보조 인력을 둔다.',s=>!!s[1]||!!s[6]),
  rule('현장 조사·면담·설문·자료 분석·시각화·장비 구입·보조 인력의 비용은 각각 4·2·2·3·2·4·1이며 합계는 11 이하이다.',s=>s.reduce((n,v,i)=>n+v*[4,2,2,3,2,4,1][i],0)<=11)
 ],'네 사업 정원, 필수 동반 사업, 비용 한도를 서로 별도로 적용한다. 현장 조사가 있으면 세 칸이 먼저 채워지므로 마지막 한 칸이 비용과 배타 조건을 모두 만족해야 한다.',[11,15,34,48,49,58],'LEET형'),
 bool('museum-projects','박물관의 연간 전시',['고대관','중세관','근대관','사진전','기획전','순회전','교육전'],[
  rule('정확히 네 전시를 연다.',s=>count(s)===4),
  rule('고대관과 중세관은 함께 열거나 함께 열지 않는다.',s=>s[0]===s[1]),
  rule('근대관을 열면 사진전은 열지 않는다.',s=>!s[2]||!s[3]),
  rule('기획전과 순회전 중 정확히 하나를 연다.',s=>xor(s[4],s[5])),
  rule('순회전을 열면 교육전도 연다.',s=>!s[5]||!!s[6]),
  rule('고대관·근대관·교육전 중 적어도 두 개를 연다.',s=>count(s,[0,2,6])>=2)
 ],'고대관·중세관의 묶음은 정원 두 칸을 함께 차지한다. 순회전의 교육전 동반 조건과 세 전시 중 두 개 이상 조건을 동시에 확인한다.',[14,34,48,49,56],'LEET형'),
 bool('network-backup','관측망의 센서 가동',['온도계','습도계','기압계','풍속계','강우계','통신기','예비전원'],[
  rule('정확히 다섯 장치를 가동한다.',s=>count(s)===5),
  rule('온도계와 습도계를 모두 가동하면 통신기도 가동한다.',s=>!(s[0]&&s[1])||!!s[5]),
  rule('통신기를 가동하면 기압계 또는 예비전원을 가동한다.',s=>!s[5]||!!s[2]||!!s[6]),
  rule('풍속계와 강우계 중 정확히 하나를 가동한다.',s=>xor(s[3],s[4])),
  rule('강우계를 가동하면 습도계도 가동한다.',s=>!s[4]||!!s[1]),
  rule('기압계와 예비전원은 동시에 가동하지 않는다.',s=>!(s[2]&&s[6]))
 ],'배타적인 두 쌍 때문에 가동 수 다섯 개를 채우는 방법이 제한된다. 연언을 전건으로 한 첫 조건은 온도계 하나만 켰을 때에는 통신기를 강제하지 않는다.',[8,11,34,48,49,56],'LEET형'),
 bool('journal-sections','학술지 특별호 구성',['논설','서평','인터뷰','자료 소개','연구 동향','번역','대담'],[
  rule('정확히 네 코너를 싣는다.',s=>count(s)===4),
  rule('논설을 실으면 서평 또는 연구 동향을 싣는다.',s=>!s[0]||!!s[1]||!!s[4]),
  rule('인터뷰와 대담 중 정확히 하나를 싣는다.',s=>xor(s[2],s[6])),
  rule('번역을 실으면 자료 소개도 싣는다.',s=>!s[5]||!!s[3]),
  rule('서평과 자료 소개를 모두 실으면 대담을 싣는다.',s=>!(s[1]&&s[3])||!!s[6]),
  rule('연구 동향과 번역은 동시에 싣지 않는다.',s=>!(s[4]&&s[5]))
 ],'논설의 후속 조건은 두 갈래 중 하나이면 충분하다. 서평과 자료 소개를 함께 넣었을 때만 대담이 필요하므로 연언 전건을 단일 조건으로 잘못 바꾸지 않는다.',[8,9,11,34,48,56],'LEET형'),
 bool('committee-testimony','위원회의 채택 진술',['A안 채택','B안 채택','C안 채택','D안 채택','갑의 발언 참','을의 발언 참','병의 발언 참'],[
  rule('A·B·C·D 네 안 중 정확히 두 안이 채택된다.',s=>count(s,[0,1,2,3])===2),
  rule('갑은 “A안이 채택되면 B안도 채택된다”라고 말했다.',s=>s[4]===Number(!s[0]||!!s[1])),
  rule('을은 “B안과 C안 중 정확히 하나가 채택된다”라고 말했다.',s=>s[5]===Number(xor(s[1],s[2]))),
  rule('병은 “D안은 채택되지 않는다”라고 말했다.',s=>s[6]===Number(!s[3])),
  rule('세 발언 가운데 정확히 두 개가 참이다.',s=>count(s,[4,5,6])===2)
 ],'채택 여부와 발언의 참·거짓을 구분한다. 먼저 여섯 가지 두 안 조합을 만든 뒤 각 발언의 진릿값을 계산하여 참인 발언이 두 개인 경우만 남긴다.',[11,37,43,48,49],'LEET형'),
 bool('archive-statements','자료 유출에 관한 진술',['가의 접속','나의 접속','다의 접속','라의 접속','첫 진술 참','둘째 진술 참','셋째 진술 참'],[
  rule('가·나·다·라 가운데 적어도 한 명, 많아야 두 명이 접속했다.',s=>count(s,[0,1,2,3])>=1&&count(s,[0,1,2,3])<=2),
  rule('첫 진술은 “가와 나는 모두 접속했다”이다.',s=>s[4]===Number(!!s[0]&&!!s[1])),
  rule('둘째 진술은 “다가 접속했거나 라가 접속했다”이다.',s=>s[5]===Number(!!s[2]||!!s[3])),
  rule('셋째 진술은 “나가 접속했다면 다는 접속하지 않았다”이다.',s=>s[6]===Number(!s[1]||!s[2])),
  rule('세 진술 가운데 정확히 하나만 거짓이다.',s=>count(s,[4,5,6])===2)
 ],'발언 하나가 거짓이라는 말은 접속자가 한 명이라는 뜻이 아니다. 연언·선언·조건문을 각각 평가한 뒤 진술 수 조건을 마지막에 적용한다.',[8,9,11,37,43],'LEET형'),
 bool('grant-witnesses','지원 사업 심사 진술',['교육안 선정','환경안 선정','문화안 선정','교통안 선정','보건안 선정','심사자 갑 참','심사자 을 참','심사자 병 참'],[
  rule('다섯 사업 중 정확히 세 개가 선정된다.',s=>count(s,[0,1,2,3,4])===3),
  rule('교육안이 선정되면 보건안도 선정된다.',s=>!s[0]||!!s[4]),
  rule('갑은 “환경안과 문화안 중 적어도 하나가 선정된다”라고 말했다.',s=>s[5]===Number(!!s[1]||!!s[2])),
  rule('을은 “교통안은 탈락한다”라고 말했다.',s=>s[6]===Number(!s[3])),
  rule('병은 “교육안과 보건안 중 정확히 하나만 선정된다”라고 말했다.',s=>s[7]===Number(xor(s[0],s[4]))),
  rule('세 심사자의 발언 중 정확히 두 개가 참이다.',s=>count(s,[5,6,7])===2)
 ],'교육안→보건안은 사실 조건이고 심사자의 말은 참일 수도 거짓일 수도 있다. 먼저 사실 조건을 만족한 사업 조합을 만들고 그 조합마다 세 발언을 평가한다.',[11,14,37,43,49],'LEET형'),
 bool('incident-accounts','시설 운영 기록의 일치',['정전','비상등 작동','방송 작동','대피 시행','출입 통제','기록 갑 참','기록 을 참','기록 병 참'],[
  rule('정전이면 비상등이 작동한다.',s=>!s[0]||!!s[1]),
  rule('방송이 작동하지 않으면 대피를 시행한다.',s=>!!s[2]||!!s[3]),
  rule('대피를 시행하면 출입을 통제한다.',s=>!s[3]||!!s[4]),
  rule('기록 갑은 “정전은 없었고 방송은 작동했다”이다.',s=>s[5]===Number(!s[0]&&!!s[2])),
  rule('기록 을은 “비상등과 출입 통제 중 정확히 하나가 성립했다”이다.',s=>s[6]===Number(xor(s[1],s[4]))),
  rule('기록 병은 “대피를 시행하지 않았다”이다.',s=>s[7]===Number(!s[3])),
  rule('세 기록 중 정확히 두 개가 참이다.',s=>count(s,[5,6,7])===2)
 ],'운영 규칙을 먼저 충족해야 하며 기록의 문장은 그 뒤에 진위를 따진다. 방송이 없을 때 대피와 통제로 이어지는 연쇄를 유지하면서 기록 둘이 참인 경우를 남긴다.',[11,15,37,43,56],'LEET형'),
 order('stage-production','공연 제작 일정',['대본','섭외','무대','의상','연습','공연'],[
  rule('대본은 섭외보다 먼저이며 섭외는 연습보다 먼저이다.',s=>s[0]<s[1]&&s[1]<s[4]),
  rule('의상은 무대 바로 다음에 진행한다.',s=>s[3]===s[2]+1),
  rule('연습은 공연보다 먼저이다.',s=>s[4]<s[5]),
  rule('대본은 두 번째가 아니다.',s=>s[0]!==1)
 ],'대본→섭외→연습→공연의 네 작업과 무대→의상 블록이 여섯 칸을 채운다. 대본이 두 번째일 수 없다는 제한과 블록의 위치를 함께 검토한다.'),
 order('shipping-inspection','출하 검사 공정',['세척','측정','촬영','봉인','포장','출하'],[
  rule('세척은 측정보다 먼저이며 측정은 봉인보다 먼저이다.',s=>s[0]<s[1]&&s[1]<s[3]),
  rule('촬영과 포장의 순서 번호 차이는 정확히 2이다.',s=>Math.abs(s[2]-s[4])===2),
  rule('포장은 출하보다 먼저이다.',s=>s[4]<s[5]),
  rule('봉인은 출하 바로 전이 아니다.',s=>s[3]!==s[5]-1),
  rule('촬영은 첫 번째도 마지막도 아니다.',s=>s[2]!==0&&s[2]!==5)
 ],'촬영과 포장의 두 방향 간격을 모두 검토한다. 세척·측정·봉인의 상대 순서는 유지하되 봉인과 출하의 비인접 조건까지 적용한다.'),
 order('seminar-stages','공동 세미나 발표',['문제','사례','비교','모형','반론','정리'],[
  rule('문제는 사례보다 먼저이며 사례는 정리보다 먼저이다.',s=>s[0]<s[1]&&s[1]<s[5]),
  rule('반론은 비교 바로 다음이다.',s=>s[4]===s[2]+1),
  rule('모형은 반론보다 먼저이다.',s=>s[3]<s[4]),
  rule('사례와 모형은 이웃하지 않는다.',s=>Math.abs(s[1]-s[3])!==1),
  rule('정리는 마지막 발표가 아니다.',s=>s[5]!==5)
 ],'비교→반론을 한 블록으로 묶고 모형은 반론보다 앞에 놓는다. 정리가 마지막이 아니라는 조건 때문에 문제·사례의 앞뒤 조건이 나머지 블록 배치와 충돌하는지 살펴야 한다.'),
 order('recording-sessions','음악 녹음 순서',['성악','피아노','현악','관악','타악','합주'],[
  rule('성악과 타악의 순서 번호 차이는 정확히 3이다.',s=>Math.abs(s[0]-s[4])===3),
  rule('피아노는 현악보다 먼저이며 현악은 합주보다 먼저이다.',s=>s[1]<s[2]&&s[2]<s[5]),
  rule('관악은 피아노 바로 다음이 아니다.',s=>s[3]!==s[1]+1),
  rule('합주는 마지막이 아니다.',s=>s[5]!==5),
  rule('성악은 관악보다 먼저이다.',s=>s[0]<s[3])
 ],'피아노·현악·합주가 필요한 세 칸을 확보하되 합주 뒤에도 한 작업이 남는다. 성악·타악의 간격과 성악·관악의 방향 조건을 함께 대입한다.'),
 matching('translation-editors','번역 편집자의 담당',['가람','나래','다온','라온','마루','바다'],['영어','일본어','중국어','독일어','프랑스어','스페인어'],[
  rule('가람은 영어 또는 일본어를 맡는다.',s=>[0,1].includes(s[0])),
  rule('나래는 영어 또는 중국어를 맡는다.',s=>[0,2].includes(s[1])),
  rule('다온은 일본어·중국어·독일어 중 하나를 맡는다.',s=>[1,2,3].includes(s[2])),
  rule('라온은 독일어 또는 프랑스어를 맡는다.',s=>[3,4].includes(s[3])),
  rule('마루는 프랑스어 또는 스페인어를 맡는다.',s=>[4,5].includes(s[4])),
  rule('가람이 영어를 맡으면 바다는 독일어를 맡지 않는다.',s=>s[0]!==0||s[5]!==3)
 ],'각 언어의 담당자는 한 명뿐이다. 가람·나래·다온의 앞쪽 언어 경쟁과 라온·마루의 뒤쪽 언어 경쟁을 동시에 좁힌 뒤 조건문을 확인한다.'),
 matching('research-offices','연구자의 방 배정',['민서','준서','예린','서아','도윤','지안'],['가실','나실','다실','라실','마실','바실'],[
  rule('민서와 준서는 각각 가실·나실·다실 중 하나를 쓴다.',s=>s[0]<=2&&s[1]<=2),
  rule('예린은 나실 또는 라실을 쓴다.',s=>[1,3].includes(s[2])),
  rule('서아는 다실 또는 마실을 쓴다.',s=>[2,4].includes(s[3])),
  rule('도윤은 라실·마실·바실 중 하나를 쓴다.',s=>s[4]>=3),
  rule('준서가 다실을 쓰면 서아는 마실을 쓴다.',s=>s[1]!==2||s[3]===4),
  rule('예린이 라실을 쓰면 지안은 바실을 쓴다.',s=>s[2]!==3||s[5]===5)
 ],'허용 방 목록만 보고 한 사람씩 고정하면 다른 사람의 유일한 방을 빼앗을 수 있다. 다실과 라실을 누가 사용하는지에 따라 따라오는 두 조건문을 마지막까지 유지한다.'),
 matching('gallery-guides','전시 안내 담당',['가','나','다','라','마','바'],['회화','조각','사진','설치','공예','영상'],[
  rule('가와 나는 각각 회화·조각·사진 중 하나를 맡는다.',s=>s[0]<=2&&s[1]<=2),
  rule('다는 사진 또는 설치를 맡는다.',s=>[2,3].includes(s[2])),
  rule('라는 조각 또는 공예를 맡는다.',s=>[1,4].includes(s[3])),
  rule('마는 설치 또는 영상을 맡는다.',s=>[3,5].includes(s[4])),
  rule('가가 회화를 맡는 경우와 바가 영상을 맡는 경우 중 정확히 하나만 성립한다.',s=>xor(Number(s[0]===0),Number(s[5]===5))),
  rule('나가 사진을 맡으면 다는 설치를 맡는다.',s=>s[1]!==2||s[2]===3)
 ],'가의 회화 담당과 바의 영상 담당을 배타적인 두 갈래로 나눈다. 각 갈래에서 사진·설치 자리의 경쟁과 나의 조건문을 함께 적용한다.'),
 matching('workshop-tracks','실습 지도자의 분야',['하늘','소리','아라','유리','지후','하람'],['목공','금속','도예','직물','유리공예','인쇄'],[
  rule('하늘은 목공·금속·도예 중 하나를 맡는다.',s=>s[0]<=2),
  rule('소리는 금속 또는 직물을 맡는다.',s=>[1,3].includes(s[1])),
  rule('아라는 도예 또는 유리공예를 맡는다.',s=>[2,4].includes(s[2])),
  rule('유리는 목공 또는 인쇄를 맡는다.',s=>[0,5].includes(s[3])),
  rule('지후는 직물·유리공예·인쇄 중 하나를 맡는다.',s=>s[4]>=3),
  rule('소리가 직물을 맡으면 아라는 유리공예를 맡는다.',s=>s[1]!==3||s[2]===4),
  rule('유리가 인쇄를 맡으면 하늘은 금속을 맡지 않는다.',s=>s[3]!==5||s[0]!==1)
 ],'역할 여섯 개가 한 번씩만 사용된다는 전역 조건이 중요하다. 직물과 인쇄를 담당하는 사람에 따른 조건문을 적용한 뒤 남은 역할을 소거한다.')
];

const permutationCache=new Map<number,State[]>();
function permutations(n:number):State[]{
 const cached=permutationCache.get(n);if(cached)return cached;
 const out:State[]=[];function walk(prefix:number[],remaining:number[]){if(!remaining.length){out.push(prefix);return;}remaining.forEach((value,i)=>walk([...prefix,value],remaining.filter((_,j)=>j!==i)));}
 walk([],Array.from({length:n},(_,i)=>i));permutationCache.set(n,out);return out;
}
function universe(s:Scenario):State[]{return s.kind==='boolean'?Array.from({length:2**s.names.length},(_,bits)=>s.names.map((_,i)=>(bits>>i)&1)):permutations(s.names.length);}
function describe(s:Scenario,v:State){
 if(s.kind==='boolean')return s.names.map((n,i)=>`${n}: ${v[i]?'성립':'불성립'}`).join(' / ');
 if(s.kind==='matching')return s.names.map((n,i)=>`${n}: ${s.roles![v[i]]}`).join(' / ');
 return [...v.keys()].sort((a,b)=>v[a]-v[b]).map(i=>s.names[i]).join(' → ');
}
function facts(s:Scenario):Fact[]{
 const out:Fact[]=[];const add=(key:string,text:string,test:Test)=>out.push({key,text,test});
 s.names.forEach((name,i)=>{
  if(s.kind==='boolean'){
   add(`yes-${i}`,`‘${name}’ 항목이 성립한다.`,v=>!!v[i]);add(`no-${i}`,`‘${name}’ 항목이 성립하지 않는다.`,v=>!v[i]);
  }else s.names.forEach((_,k)=>{
   add(`at-${i}-${k}`,s.kind==='matching'?`${name}의 담당은 ${s.roles![k]}이다.`:`${name}의 순서는 ${k+1}번이다.`,v=>v[i]===k);
   add(`not-at-${i}-${k}`,s.kind==='matching'?`${name}의 담당은 ${s.roles![k]}에 해당하지 않는다.`:`${name}의 순서는 ${k+1}번이 아니다.`,v=>v[i]!==k);
  });
  for(let j=i+1;j<s.names.length;j++){
   const pair=`‘${name}’ 항목과 ‘${s.names[j]}’ 항목`;
   if(s.kind==='boolean'){
    add(`both-${i}-${j}`,`${pair}이 모두 성립한다.`,v=>!!v[i]&&!!v[j]);
    add(`any-${i}-${j}`,`${pair} 중 적어도 하나가 성립한다.`,v=>!!v[i]||!!v[j]);
    add(`not-both-${i}-${j}`,`${pair}이 동시에 성립하는 일은 없다.`,v=>!(v[i]&&v[j]));
    add(`same-${i}-${j}`,`${pair}의 성립 여부는 같다.`,v=>v[i]===v[j]);
    add(`xor-${i}-${j}`,`${pair} 중 정확히 하나만 성립한다.`,v=>xor(v[i],v[j]));
    add(`if-${i}-${j}`,`‘${name}’ 항목이 성립하면 ‘${s.names[j]}’ 항목도 성립한다.`,v=>!v[i]||!!v[j]);
    add(`if-${j}-${i}`,`‘${s.names[j]}’ 항목이 성립하면 ‘${name}’ 항목도 성립한다.`,v=>!v[j]||!!v[i]);
   }else if(s.kind==='order'){
    add(`before-${i}-${j}`,`${name}의 순서가 ${s.names[j]}의 순서보다 앞이다.`,v=>v[i]<v[j]);
    add(`after-${i}-${j}`,`${name}의 순서가 ${s.names[j]}의 순서보다 뒤이다.`,v=>v[i]>v[j]);
    add(`adj-${i}-${j}`,`${name} 및 ${s.names[j]}의 순서는 바로 이웃한다.`,v=>Math.abs(v[i]-v[j])===1);
    add(`not-adj-${i}-${j}`,`${name} 및 ${s.names[j]}의 순서는 이웃하지 않는다.`,v=>Math.abs(v[i]-v[j])!==1);
   }
  }
 });
 if(s.kind==='boolean')for(let i=0;i<s.names.length;i++)for(let j=0;j<s.names.length;j++)for(let k=j+1;k<s.names.length;k++){
  if(i===j||i===k)continue;
  add(`if-any-${i}-${j}-${k}`,`‘${s.names[i]}’ 항목이 성립하면 ‘${s.names[j]}’ 항목과 ‘${s.names[k]}’ 항목 중 적어도 하나가 성립한다.`,v=>!v[i]||!!v[j]||!!v[k]);
  add(`both-if-${i}-${j}-${k}`,`‘${s.names[j]}’ 항목과 ‘${s.names[k]}’ 항목이 모두 성립하면 ‘${s.names[i]}’ 항목도 성립한다.`,v=>!(v[j]&&v[k])||!!v[i]);
 }
 return out;
}
const rotate=<T>(items:T[],offset:number)=>[...items.slice(offset%items.length),...items.slice(0,offset%items.length)];
const signature=(states:State[],test:Test)=>states.map(s=>test(s)?'1':'0').join('');
export const finalLogicDiagnostics:{id:string;difficulty:LogicDifficulty;models:number;questions:number;distinctConsequences:number;conditionalModels:number}[]=[];
export const finalLogicQuestions:KoreanQuestion[]=[];

for(const [si,s] of scenarios.entries()){
 const all=universe(s),valid=all.filter(v=>s.rules.every(r=>r.test(v)));
 if(valid.length<2)throw Error(`${s.id}: 최소 두 모형 필요, 현재 ${valid.length}`);
 const premiseSignatures=new Set(s.rules.map(r=>signature(all,r.test)));
 const ff=rotate(facts(s),si*13);
 const derived=ff.filter(f=>valid.every(f.test)&&!premiseSignatures.has(signature(all,f.test)));
 const contingent=ff.filter(f=>valid.some(f.test)&&valid.some(v=>!f.test(v)));
 if(!derived.length||contingent.length<4)throw Error(`${s.id}: 독립 추론/오답 후보 부족`);
 const extra=contingent.find(f=>{
  const reduced=valid.filter(f.test);return reduced.length>=1&&reduced.length<valid.length&&ff.some(g=>g.key!==f.key&&!valid.every(g.test)&&reduced.every(g.test)&&signature(all,g.test)!==signature(all,f.test));
 });
 if(!extra)throw Error(`${s.id}: 추가 조건 후보 부족`);
 const reduced=valid.filter(extra.test);
 const conditional=ff.find(f=>f.key!==extra.key&&!valid.every(f.test)&&reduced.every(f.test)&&signature(all,f.test)!==signature(all,extra.test));
 if(!conditional)throw Error(`${s.id}: 추가 조건의 새로운 추론 없음`);
 const promptBase=`${s.title} · 기출 유형 연습(자체 제작)\n${s.intro}\n${s.rules.map((r,i)=>`${i+1}. ${r.text}`).join('\n')}`;
 type Choice={text:string;reason:string;correct:boolean};
 const push=(key:string,ask:string,choices:Choice[],proof:string)=>{
  if(choices.length!==5||choices.filter(c=>c.correct).length!==1||new Set(choices.map(c=>c.text)).size!==5)throw Error(`${s.id}/${key}: 보기 오류`);
  const correct=choices.find(c=>c.correct)!,others=choices.filter(c=>!c.correct),answer=(si+finalLogicQuestions.length)%5;
  others.splice(answer,0,correct);
  finalLogicQuestions.push({id:`ko-final-${s.id}-${key}`,scenarioId:`ko-final-scenario-${s.id}`,subject:'korean',section:'논리학',group:s.kind==='boolean'?(s.difficulty==='기초'?'명제 논리':'조건 퍼즐'):'조건 퍼즐',level:s.difficulty==='기초'?1:4,origin:'자체 제작',provenance:'original',logicDifficulty:s.difficulty,topicId:`ko-logic-${s.theory[0]}`,theoryIds:s.theory.map(n=>`ko-logic-${n}`),prompt:promptBase+'\n\n'+ask,options:others.map(c=>c.text),answer,explanation:s.explain+' '+proof,optionExplanations:others.map(c=>c.reason)});
 };
 const configurations=(models:State[],extraCondition?:Fact):Choice[]=>{
  const good=rotate(models,si)[0];
  const bad=rotate(all.filter(v=>!models.includes(v)),si*7).slice(0,4);
  if(bad.length!==4)throw Error(s.id+' 구성 오답 부족');
  return[{text:describe(s,good),correct:true,reason:`모든 기본 조건${extraCondition?'과 추가 조건':''}을 만족하는 구성이다. ${s.explain}`},...bad.map(v=>{
   const broken=s.rules.filter(r=>!r.test(v));return{text:describe(s,v),correct:false,reason:broken.length?`이 구성은 다음 조건을 위반한다: ${broken.map(r=>r.text).join(' ')}`:`기본 조건은 만족하지만 추가 조건 ‘${extraCondition!.text}’을 위반한다.`};
  })];
 };
 push('possible','모든 조건을 만족할 수 있는 완전한 구성은?',configurations(valid),`가능한 전체 구성을 열거하면 ${valid.length}개이고 정답 구성은 그중 하나이다.`);
 let remaining=all;const stages=s.rules.map((r,i)=>{remaining=remaining.filter(r.test);return `${i+1}번 조건 적용 뒤 ${remaining.length}개`;});
 const countingProof=`후보 ${all.length}개에서 ${stages.join(' → ')}가 남는다.`;
 const numeric=new Set<number>([valid.length]);let d=1;while(numeric.size<5){if(valid.length-d>=0)numeric.add(valid.length-d);if(numeric.size<5)numeric.add(valid.length+d);d++;}
 push('count','모든 조건을 만족하는 서로 다른 완전한 구성은 모두 몇 개인가?',Array.from(numeric).map(n=>({text:`가능한 구성 ${n}가지`,correct:n===valid.length,reason:n===valid.length?`${countingProof} ${s.explain}`:`실제로는 ${valid.length}개이다. ${n<valid.length?'가능한 구성을 빠뜨린 수':'조건을 위반한 구성까지 포함한 수'}이므로 맞지 않는다. ${countingProof}`})),countingProof);
 const forced=derived[0];
 push('must','조건을 함께 고려할 때 반드시 참인 것은?',[{text:forced.text,correct:true,reason:`조건을 함께 적용하여 남긴 ${valid.length}개 구성 모두에서 이 결론이 성립한다. ${s.explain}`},...contingent.slice(0,4).map(f=>({text:f.text,correct:false,reason:`반드시 참은 아니다. 반례: ${describe(s,valid.find(v=>!f.test(v))!)}. 이 구성은 모든 조건을 만족하지만 이 보기는 성립하지 않는다.`}))],`각 조건을 따로 읽는 데 그치지 않고 함께 적용하면 정답의 내용이 모든 가능한 구성에서 성립한다.`);
 push('extra-possible',`추가로 ‘${extra.text}’라는 사실을 알았다. 이제 가능한 구성은?`,configurations(reduced,extra),`추가 조건을 반영하면 가능한 구성이 ${valid.length}개에서 ${reduced.length}개로 줄어든다.`);
 const notForced=ff.filter(f=>f.key!==conditional.key&&reduced.some(v=>!f.test(v))).slice(0,4);
 push('extra-must',`추가로 ‘${extra.text}’라는 사실을 알았다. 새 조건까지 고려할 때 반드시 참인 것은?`,[{text:conditional.text,correct:true,reason:`추가 조건 전에는 확정할 수 없었지만, 추가 조건 뒤 남는 ${reduced.length}개 구성에서는 모두 참이다. 가능한 구성 예: ${describe(s,reduced[0])}.`},...notForced.map(f=>({text:f.text,correct:false,reason:`추가 조건까지 충족하는 반례: ${describe(s,reduced.find(v=>!f.test(v))!)}. 이 구성에서 해당 보기는 거짓이므로 반드시 참은 아니다.`}))],`추가 조건을 적용한 뒤 남은 구성마다 보기를 확인하면 새롭게 공통으로 성립하는 내용을 찾을 수 있다.`);
 finalLogicDiagnostics.push({id:s.id,difficulty:s.difficulty,models:valid.length,questions:5,distinctConsequences:derived.length,conditionalModels:reduced.length});
}
