import {historyFinalQuestions} from './assessmentFinal';
import type {Topic,Question,Level,Reference} from '../../types';
import base from './base.json';
import {koreaRows} from './korea';
import {europeRows} from './europe';
import {asiaRows} from './asia';
import {northEastRows} from './northEast';
import {americaRows,brazilRows} from './americas';
import {mediterraneanRows,turkicRows} from './mediterranean';
import {turningPoints} from './turningPoints';
import {oceaniaRows,africaRows} from './worldRegions';
import {southAsiaRows} from './southAsia';
export type Evidence='고고학'|'문헌 기록'|'전승·신화';
type HistoryTopic=Topic&{evidenceType?:Evidence;sortYear?:number};
interface Row{year:number;date:string;title:string;countries:string[];continent:string;evidence:Evidence;sentences:string[];key:string}
const countries=['한국','일본','중국','영국','프랑스','독일','이탈리아','스페인·포르투갈','그리스·터키','미국','로마','고대~중세 유럽','아프리카·중동','북유럽','러시아','브라질'];
const worldSources:Reference[]=[{title:'메트로폴리탄 미술관 · 지역별 역사 연표',url:'https://www.metmuseum.org/ko/toah/chronology'},{title:'OpenStax · 세계사 교육과정과 연표',url:'https://openstax.org/books/world-history-volume-2/pages/b-world-history-volume-2-from-1400-maps-and-timelines'}];
const koreanSources:Reference[]=[{title:'국사편찬위원회 · 한국사 연대기',url:'https://contents.history.go.kr/front/kc/main.do'}];
const foundingSource:Reference={title:'우리역사넷 · 단군 이야기의 사료와 건국 연대',url:'https://contents.history.go.kr/front/ht/view.do?levelId=ht_001_0020_0020',note:'기원전 2333년은 후대 전승의 연대이며 고고학적 확정 연도가 아닙니다.'};
function fromKorea(text:string):Row[]{return text.trim().split('\n').map((s,i)=>{const[y,date,title,evidence,body]=s.split('|');return{year:+y,date,title,countries:['한국'],continent:'아시아',evidence:evidence as Evidence,sentences:body.split('§'),key:`ko-${i+1}`};});}
export function regionalEra(country:string,y:number,evidence:Evidence='문헌 기록'):string{
 if(evidence==='고고학'&&y< -1000)return'선사 · 고고학';
 if(country==='한국')return y< -108?'고대 · 고조선':y<313?'고대 · 여러 나라':y<676?'고대 · 삼국':y<918?'고대 · 남북국':y<1392?'중세 · 고려':y<1600?'근세 · 조선 전기':y<1876?'근세 · 조선 후기':y<1910?'근대 · 개항·대한제국':y<1945?'근대 · 일제강점기':'현대 · 해방 이후';
 if(country==='일본')return y<300?'선사 · 조몬·야요이':y<1185?'고대 · 고훈~헤이안':y<1603?'중세 · 무사정권':y<1868?'근세 · 에도':y<1945?'근대 · 메이지~전전':'현대 · 전후';
 if(country==='중국')return y< -221?'고대 · 선진':y<220?'고대 · 진한':y<589?'고대 · 분열기':y<960?'중세 · 수당':y<1368?'중세 · 송원':y<1840?'근세 · 명청':y<1949?'근대 · 개항·혁명':'현대 · 중화인민공화국';
 if(country==='로마')return y< -509?'고대 · 형성과 왕정':y< -27?'고대 · 공화정':y<284?'고대 · 원수정':y<476?'고대 후기 · 제국 재편':y<1453?'중세 · 동로마와 계승':'근현대 · 로마의 유산';
 if(country==='브라질')return y<1500?'식민 이전 · 원주민 사회':y<1822?'근세 · 식민지':y<1889?'근대 · 제국':y<1930?'근대 · 제1공화국':y<1985?'현대 · 바르가스·군정':'현대 · 민주화 이후';
 if(country==='미국')return y<1492?'식민 이전 · 원주민 사회':y<1776?'근세 · 식민지':y<1861?'근대 · 독립과 확장':y<1914?'근대 · 내전과 산업화':'현대 · 20세기 이후';
 if(country==='러시아')return y<882?'고대 · 초기 사회':y<1240?'중세 · 루스':y<1547?'중세 · 공국과 몽골':y<1721?'근세 · 모스크바 차르국':y<1917?'근대 · 러시아 제국':y<1991?'현대 · 혁명과 소련':'현대 · 소련 해체 이후';
 if(country==='영국')return y<410?'고대 · 브리튼과 로마':y<1066?'중세 · 앵글로색슨':y<1485?'중세 · 노르만 이후 왕국':y<1714?'근세 · 튜더·스튜어트':y<1914?'근대 · 산업화와 제국':'현대 · 세계대전 이후';
 if(country==='프랑스')return y<481?'고대 · 갈리아와 로마':y<987?'중세 · 프랑크 왕국':y<1498?'중세 · 카페·발루아':y<1789?'근세 · 왕권 강화':y<1914?'근대 · 혁명·제정·공화정':'현대 · 세계대전 이후';
 if(country==='독일')return y<800?'고대·초기중세 · 게르만 사회':y<1500?'중세 · 신성로마제국':y<1806?'근세 · 종교개혁과 제국':y<1918?'근대 · 연방과 통일제국':y<1945?'현대 · 바이마르·나치':y<1990?'현대 · 분단':'현대 · 재통일 이후';
 if(country==='이탈리아')return y<476?'고대 · 이탈리아와 로마':y<1494?'중세 · 왕국과 도시':y<1861?'근세·근대 · 분립과 통일운동':y<1946?'근현대 · 통일왕국과 파시즘':'현대 · 공화국';
 if(country==='스페인·포르투갈')return y<711?'고대·초기중세 · 이베리아':y<1492?'중세 · 알안달루스와 여러 왕국':y<1808?'근세 · 대서양 제국':y<1914?'근대 · 왕정과 헌정 갈등':y<1975?'현대 · 공화정·내전·독재':'현대 · 민주화 이후';
 if(country==='북유럽')return y<800?'고대 · 북유럽의 초기 사회':y<1050?'중세 · 바이킹 시대':y<1523?'중세 · 왕국과 연합':y<1814?'근세 · 종교개혁과 왕국 경쟁':y<1914?'근대 · 헌정과 국민국가':'현대 · 민주주의와 복지국가';
 if(country==='그리스·터키')return y<500?'고대 · 그리스·아나톨리아·로마':y<1453?'중세 · 동로마·튀르크계 정권':y<1821?'근세 · 오스만 제국':y<1923?'근대 · 독립운동과 제국 재편':'현대 · 그리스·튀르키예';
 return y<500?'고대':y<1500?'중세':y<1789?'근세':y<1914?'근대':'현대';
}
function parseWorld(text:string,continent='유럽',prefix='eu'):Row[]{return text.trim().split('\n').map((s,i)=>{const[y,date,title,cs,evidence,body]=s.split('|');return{year:+y,date,title,countries:cs.split(',').filter(Boolean),continent,evidence:evidence as Evidence,sentences:body.split('§'),key:`${prefix}-${i+1}`};});}
function yearFromText(date:string):number{const n=Number(date.match(/[\d,]+/)?.[0]?.replaceAll(',','')||0);if(date.includes('세기')){const start=date.includes('기원전')?-n*100:(n-1)*100;return start+(/후반/.test(date)?50:/중반/.test(date)?40:/말/.test(date)?75:0);}if(date.includes('만 년'))return-n*10000;if(date.includes('년 전'))return-n;return date.includes('기원전')?-n:n;}
const archaeologicalTitles=new Set(['사훌 대륙의 초기 인류 정착','농경과 정착의 확대','메소포타미아 도시의 성장','카랄의 도시 문명','중국 상 왕조의 성장','라피타 문화의 태평양 확산','올메카 문화의 성장','철기 기술과 농업의 확대','마오리의 아오테아로아 정착','노르드인의 북아메리카 도달']);
const baseTopics:HistoryTopic[]=(base as Topic[]).map(t=>{const y=yearFromText(t.year||'0');const evidence:Evidence=/전승|신화/.test(t.year||'')?'전승·신화':archaeologicalTitles.has(t.title)||y< -3500?'고고학':'문헌 기록';const {practice,...kept}=t;const region=t.section==='특별 연표'?t.group:t.tags?.includes('한국')?'한국':t.tags?.includes('일본')?'일본':t.tags?.includes('중국')?'중국':t.group;const paragraphs=t.section==='변곡점'?turningPoints[t.title]:t.explanation;if(!paragraphs)throw new Error(`변곡점 해설 누락: ${t.title}`);return{...kept,summary:t.section==='변곡점'?paragraphs[1]:t.summary,explanation:paragraphs,era:regionalEra(region,y,evidence),evidenceType:evidence,sortYear:y};});
const extraRows:Row[]=[...fromKorea(koreaRows),...parseWorld(europeRows),...parseWorld(asiaRows,'아시아','as'),...parseWorld(northEastRows,'유럽','ne'),...parseWorld(americaRows,'북중미','us'),...parseWorld(brazilRows,'남미','br'),...parseWorld(mediterraneanRows,'유럽','med'),...parseWorld(turkicRows,'아시아','turk'),...parseWorld(oceaniaRows,'오세아니아','oc'),...parseWorld(africaRows,'아프리카','af'),...parseWorld(southAsiaRows,'아시아','in')];
const sourceFor=(r:Row):Reference[]=>r.title==='단군의 고조선 건국 전승'?[foundingSource,...koreanSources]:r.countries.includes('한국')?koreanSources:r.title==='괴베클리 테페의 거석 구조물'?[{title:'유네스코 · 괴베클리 테페의 고고학적 근거',url:'https://whc.unesco.org/en/list/1572/'},...worldSources]:/돌궐|퀼테긴/.test(r.title)?[{title:'유네스코 · 중앙아시아의 튀르크 제국',url:'https://en.unesco.org/silkroad/sites/default/files/knowledge-bank-article/vol_III%20silk%20road_the%20turk%20empire.pdf'},{title:'유네스코 · 오르혼 계곡의 유적과 비문',url:'https://whc.unesco.org/en/list/1081/'}]:/셀주크|만지케르트|쾨세다으/.test(r.title)?[{title:'메트로폴리탄 미술관 · 아나톨리아 셀주크 역사',url:'https://www.metmuseum.org/essays/the-art-of-the-seljuq-period-in-anatolia-1081-1307'},...worldSources]:/코르도바/.test(r.title)?[{title:'메트로폴리탄 미술관 · 이베리아의 우마이야 시대',url:'https://www.metmuseum.org/it/essays/the-art-of-the-umayyad-period-in-spain-711-1031'},...worldSources]:r.countries.includes('브라질')?[{title:'브라질 교육부 · 브라질사 연표',url:'https://portal.mec.gov.br/seed/arquivos/pdf/linhadotempo.pdf'},...worldSources]:r.countries.includes('미국')?[{title:'미국 의회도서관 · 사료 기반 미국사 연표',url:'https://www.loc.gov/classroom-materials/united-states-history-primary-source-timeline/'},...worldSources]:r.countries.includes('영국')?[{title:'영국 의회 · 의회의 발전',url:'https://www.parliament.uk/about/living-heritage/evolutionofparliament/'},...worldSources]:worldSources;
const oceaniaSources:Reference[]=[{title:'오스트레일리아 국립박물관 · 역사 교육 연표',url:'https://www.nma.gov.au/defining-moments/defining-moments-timeline'},{title:'뉴질랜드 문화유산부 · 정치·헌정사 연표',url:'https://nzhistory.govt.nz/politics/milestones'},{title:'유엔 · 신탁통치와 탈식민화 연표',url:'https://www.un.org/dppa/decolonization/en/history/former-trust-and-nsgts'}];
function make(r:Row,section:string,group:string,suffix:string):HistoryTopic{return{id:`history-v2-${r.key}-${suffix}`,subject:'history',section,group,title:r.title,year:r.date,sortYear:r.year,era:regionalEra(group,r.year,r.evidence),evidenceType:r.evidence,kind:'timeline',level:(r.year<500?1:r.year<1789?2:3)as Level,summary:r.sentences[0],explanation:r.sentences,tags:[r.continent,...r.countries,`history-event-v2-${r.key}`],sources:r.title==='뉴기니 쿠크의 초기 농경'?[{title:'유네스코 · 쿠크의 초기 농경 유적',url:'https://whc.unesco.org/en/list/887/'}]:r.title==='난마돌의 거석 도시 건설'?[{title:'유네스코 · 난마돌의 고고학적 근거',url:'https://whc.unesco.org/en/list/1503/'}]:r.continent==='오세아니아'?oceaniaSources:sourceFor(r)};}
const newTopics:HistoryTopic[]=extraRows.flatMap(r=>[make(r,'대륙별 연표',r.continent,'continent'),...countries.filter(c=>c==='고대~중세 유럽'?r.continent==='유럽'&&r.year<1500:r.countries.includes(c)).map((c)=>make(r,'특별 연표',c,`country-${countries.indexOf(c)}`))]);
const broadTitles=new Set(['사훌 대륙의 초기 인류 정착','카랄의 도시 문명','라피타 문화의 태평양 확산','올메카 문화의 성장','악숨 왕국의 성장','마야 고전기의 시작','아바스 왕조의 성립','송 왕조의 성립','말리 제국의 성장','테노치티틀란의 건설','잉카 제국의 팽창','훈민정음 반포','브라질 노예제 폐지','와이탕이 조약','뉴질랜드 여성 참정권','미국 민권법','남아프리카공화국의 첫 전 인종 총선','뉴기니 쿠크의 초기 농경','그레이트 짐바브웨의 성장','인더스 문명의 도시화','불교와 자이나교의 전개','마우리아 제국의 성립','칼링가 전쟁과 아쇼카의 통치 전환','굽타 왕조의 성장','델리 술탄국의 시작','무굴 제국의 성립','플라시 전투','인도 대봉기','소금 행진','방글라데시 독립']);
const existingCore=new Set(baseTopics.filter(t=>t.section==='기본연표').map(t=>t.title));
const existingTurn=new Set(baseTopics.filter(t=>t.section==='변곡점').map(t=>t.title));
const extraViews:HistoryTopic[]=[...baseTopics,...newTopics].filter(t=>t.section==='대륙별 연표').flatMap(t=>{
 const views:HistoryTopic[]=[];
 if(broadTitles.has(t.title)&&!existingCore.has(t.title))views.push({...t,id:`${t.id}-core-view`,section:'기본연표',group:'세계사의 큰 흐름',era:regionalEra('세계',t.sortYear||0,t.evidenceType)});
 const paragraphs=turningPoints[t.title];
 if(paragraphs&&!existingTurn.has(t.title))views.push({...t,id:`${t.id}-turn-view`,section:'변곡점',group:'인류사의 전환',era:regionalEra('세계',t.sortYear||0,t.evidenceType),summary:paragraphs[1],explanation:paragraphs});
 return views;
});
export const historyTopics:HistoryTopic[]=[...baseTopics,...newTopics,...extraViews].sort((a,b)=>(a.sortYear||0)-(b.sortYear||0));
type ExplainedQuestion=Question&{optionExplanations:string[]};
function hash(s:string){let h=0;for(const c of s)h=Math.imul(h,31)+c.charCodeAt(0)|0;return h>>>0;}
function quizBank(topics:HistoryTopic[]):ExplainedQuestion[]{
 const questions:ExplainedQuestion[]=[];
 for(const t of topics){
  const candidates=topics.filter(o=>o.id!==t.id&&o.section===t.section&&o.group===t.group&&o.era===t.era&&o.level===t.level&&o.fineField===t.fineField&&o.title!==t.title).sort((a,b)=>Math.abs((a.sortYear||0)-(t.sortYear||0))-Math.abs((b.sortYear||0)-(t.sortYear||0))||hash(t.id+a.id)-hash(t.id+b.id));
  const seen=new Set<string>();const rivals=candidates.filter(o=>{if(seen.has(o.title))return false;seen.add(o.title);return true;}).slice(0,3);if(rivals.length<3)continue;
  const all=[t,...rivals].sort((a,b)=>hash(t.id+a.id)-hash(t.id+b.id));
  const clues=[t.summary,t.explanation[0],t.explanation[1]].filter((s,i,a)=>s&&a.indexOf(s)===i);
  for(let i=0;i<clues.length;i++){
   const clue=clues[i].replaceAll(t.title,'이 사건');
   questions.push({id:`${t.id}-v2-fact-${i}`,subject:'history',section:t.section,group:t.group,level:t.level,era:t.era,topicId:t.id,prompt:`${t.group} · ${t.year}\n${clue}\n이 설명과 연결되는 사건은?`,options:all.map(x=>x.title),answer:all.findIndex(x=>x.id===t.id),explanation:`${t.year}의 ‘${t.title}’입니다. ${clues[i]}`,optionExplanations:all.map(x=>x.id===t.id?`정답의 근거: ${clues[i]}`:`${x.year}의 ‘${x.title}’: ${x.summary}`)});
  }
  const descriptions=all.map(x=>x.explanation[1]||x.summary);
  if(new Set(descriptions).size===4)questions.push({id:`${t.id}-v2-change`,subject:'history',section:t.section,group:t.group,level:t.level,era:t.era,topicId:t.id,prompt:`${t.year}의 ‘${t.title}’과 연결되는 변화 또는 배경으로 가장 적절한 것은?`,options:descriptions,answer:all.findIndex(x=>x.id===t.id),explanation:descriptions[all.findIndex(x=>x.id===t.id)],optionExplanations:all.map(x=>`${x.year}의 ‘${x.title}’에 해당합니다. ${x.summary}`)});
 }
 return questions;
}
export const historyQuestions:Question[]=[...quizBank(historyTopics),...historyFinalQuestions(historyTopics)];
export const historyCoverage={topics:historyTopics.length,uniqueEvents:new Set(historyTopics.flatMap(t=>t.tags?.filter(x=>x.startsWith('history-event-'))||[])).size,questions:historyQuestions.length,specialGroups:countries.map(group=>({group,count:historyTopics.filter(t=>t.section==='특별 연표'&&t.group===group).length,target:group==='한국'?120:60})),groups:[...new Set(historyTopics.map(t=>`${t.section}|${t.group}`))].map(key=>{const[section,group]=key.split('|');return{section,group,topics:historyTopics.filter(t=>t.section===section&&t.group===group).length,questions:historyQuestions.filter(q=>q.section===section&&q.group===group).length};}),evidenceTypes:['고고학','문헌 기록','전승·신화'],notes:['기존 학습 ID를 보존했습니다.','기원전 2333년은 문헌에 전하는 건국 전승으로 표시합니다.','동일 사건의 대륙·국가 재분류는 고유사건 수에서 중복 계산하지 않습니다.','변곡점은 기본연표와 별개로 원인·구조 변화·영향을 설명합니다.','오답 후보는 같은 분류·시대·난이도에서만 선택합니다.']};
