import type {Level,Reference,Media} from '../../types';
import {artsTopics,artsMedia} from '../arts';
import {lessons,people,mergeLegacy,buildQuestionBank,coverage,type CurriculumTopic,type CurriculumQuestion} from '../music/curriculumEngine';
import {architecturePeople} from './people';
import {architectureMovements,architectureConcepts} from './lessons';
const source:Reference={title:'RIBA · 건축 도면·사진·모형·역사 자료',url:'https://www.riba.org/explore/riba-collections/',note:'설계자의 원자료와 건축사의 확장 학습을 위한 기관 자료 모음'};
const heritage:Reference={title:'UNESCO · 세계유산 건축과 보존 자료',url:'https://whc.unesco.org/en/list/'};
const energy:Reference={title:'AIA · 에너지와 설계의 통합',url:'https://www.aia.org/design-excellence/aia-framework-for-design-excellence/energy'};
const preservation:Reference={title:'NPS · 역사적 건물의 보존·재활용 해설',url:'https://www.nps.gov/articles/000/guidelines-rehabilitating-historic-buildings.htm',note:'보존 개념의 비교 자료이며 한국의 법적 적용 기준을 대신하지 않는다.'};
const digital:Reference={title:'buildingSMART · 개방형 건축 정보 교환',url:'https://www.buildingsmart.org/standards/bsi-standards/industry-foundation-classes/'};
const fieldRules:Record<string,{level:Level;era:string;image:string}>={
 '건축 표현':{level:1,era:'설계 기초',image:'palace'},'구조의 원리':{level:2,era:'설계 핵심',image:'pantheon'},'재료와 시공':{level:2,era:'설계 핵심',image:'savoye'},'외피와 환경':{level:3,era:'설계 심화',image:'bauhaus'},'공간과 사용':{level:1,era:'설계 기초',image:'palace'},'대지와 도시':{level:2,era:'설계 핵심',image:'falling'},'포용과 공공성':{level:3,era:'설계 심화',image:'sydney'},'보존과 평가':{level:4,era:'설계 응용',image:'chartres'},'디지털 설계':{level:3,era:'설계 심화',image:'sydney'},'탄소와 건물 운영':{level:4,era:'설계 응용',image:'palace'}
};
const legacyConceptFields:Record<string,string>={
 '평면도':'건축 표현','입면도와 단면도':'건축 표현','스케일':'건축 표현','하중과 하중 경로':'구조의 원리','기둥과 보':'구조의 원리','아치':'구조의 원리','볼트와 돔':'구조의 원리','부벽':'구조의 원리','캔틸레버':'구조의 원리','철근콘크리트':'재료와 시공','커튼월':'외피와 환경','필로티':'공간과 사용','동선':'공간과 사용','프로그램':'공간과 사용','대지와 맥락':'대지와 도시','자연채광':'외피와 환경','자연환기와 패시브 설계':'외피와 환경','유니버설 디자인':'포용과 공공성','적응적 재사용':'보존과 평가','건축 비평과 사용 후 평가':'보존과 평가'
};
const regional=new Set(['고대 이집트 건축','고대 그리스 건축','고대 로마 건축','비잔틴 건축','이슬람 건축의 여러 전통','한국 전통 목조건축','메소포타미아 건축','인도 불교 건축','중국 목조건축 전통','일본 목조건축 전통']);
const historic=new Set(['로마네스크','고딕 건축','르네상스 건축','바로크 건축','신고전주의 건축','매너리즘 건축','로코코 건축과 실내','고딕 리바이벌','보자르 건축','팔라디오주의']);
const industrial=new Set(['예술공예운동','아르누보','모더니즘 건축','바우하우스','유기적 건축','시카고학파 건축','데스테일 건축','표현주의 건축','국제주의 양식','아르데코 건축']);
function referenceMedia(key:string,context:string):Media|undefined{const image=artsMedia[key];return image?{...image,related:true,title:`${context} 비교를 위한 참고 사진 · ${image.title}`} : undefined;}
const personSourceMap:Record<string,Reference>={
 '안드레아 팔라디오':{title:'UNESCO · 비첸차와 팔라디오의 베네토 별장',url:'https://whc.unesco.org/en/list/712/'},
 '발터 그로피우스':{title:'UNESCO · 바우하우스 유산',url:'https://whc.unesco.org/en/list/729/'},
 '르 코르뷔지에':{title:'UNESCO · 르 코르뷔지에의 건축 작품',url:'https://whc.unesco.org/en/list/1321/'},
 '미마르 시난':{title:'UNESCO · 셀리미예 모스크와 사회 복합시설',url:'https://whc.unesco.org/en/list/1366/'},
 '클로드 니콜라 르두':{title:'UNESCO · 왕립 제염소',url:'https://whc.unesco.org/en/list/203/'},
 '존 소인':{title:'Sir John Soane’s Museum · 건축 작품',url:'https://www.soane.org/soanes-buildings'},
 '에일린 그레이':{title:'V&A · Eileen Gray',url:'https://www.vam.ac.uk/collections/eileen-gray'},
 '릴리 라이히':{title:'MoMA · 1931년 1인 주거실 설계',url:'https://www.moma.org/collection/works/107237'},
 '샬로트 페리앙':{title:'MoMA · 근대 실내와 협업',url:'https://www.moma.org/calendar/exhibitions/2714'},
 '안 라카통':{title:'Pritzker Prize · 라카통과 바살의 경력·대표작',url:'https://www.pritzkerprize.com/laureates/anne-lacaton-and-jean-philippe-vassal'},
 '프란시스 케레':{title:'Pritzker Prize · Francis Kéré',url:'https://www.pritzkerprize.com/laureates/diebedo-francis-kere'}
};
const merged=mergeLegacy('architecture',artsTopics,[...lessons('architecture','movement',architectureMovements,source,artsMedia),...lessons('architecture','concept',architectureConcepts,source,artsMedia)],people('architecture',architecturePeople,source,artsMedia));
export const architectureTopics:CurriculumTopic[]=merged.map(t=>{
 if(t.kind==='concept'){
  const field=legacyConceptFields[t.title]??t.fineField;const rule=fieldRules[field];if(!rule)throw new Error(`Unknown architecture field: ${field}`);
  const sources=field==='디지털 설계'?[digital,source]:field==='보존과 평가'?[preservation,heritage]:field==='외피와 환경'||field==='탄소와 건물 운영'?[energy,source]:t.sources;
  return {...t,group:field,fineField:field,level:rule.level,era:rule.era,subtitle:t.era,tags:[field,rule.era],sources,image:t.image?{...t.image,related:true,title:t.image.title.startsWith('개념')?t.image.title:`개념 비교를 위한 실제 건축 사진 · ${t.image.title}`}:referenceMedia(rule.image,`${field}의 공간·재료`)};
 }
 if(t.kind==='movement'){
  const field=regional.has(t.title)?'지역과 전통':historic.has(t.title)?'역사양식과 해석':industrial.has(t.title)?'산업화와 근대':'현대의 접근과 비판';
  const era=field==='지역과 전통'?'전근대':field==='역사양식과 해석'?'중세~근대':field==='산업화와 근대'?'19~20세기':'20세기 이후';
  return {...t,group:field,fineField:field,level:(field==='현대의 접근과 비판'?3:2)as Level,era,subtitle:t.era,tags:[field,era],sources:[...t.sources,heritage],image:t.title==='신고전주의 건축'?referenceMedia('parthenon','후대가 재해석한 고대 고전건축'):t.image??referenceMedia(field==='지역과 전통'?'palace':field==='역사양식과 해석'?'chartres':field==='산업화와 근대'?'savoye':'sydney','시대·구조의 차이')};
 }
 const specialSource=personSourceMap[t.title];
 const image=t.title==='비트루비우스'?referenceMedia('pantheon','고대 로마 건축'):t.image??referenceMedia(t.fineField==='고전 공간과 구조'?'parthenon':t.fineField==='근대 전환과 역사'?'ledoux':t.fineField==='일본 현대'?'ando':t.fineField==='한국 현대'?'kimsoogeun':t.fineField==='미주의 근현대'?'falling':t.fineField==='기후와 지역 공동체'?'palace':t.fineField==='유럽의 현대 실험'?'hadid':'savoye','다른 설계자의 공간·재료');
 return {...t,practice:artsTopics.find(old=>old.id===t.id)?.practice??t.practice,sources:specialSource?[specialSource,...t.sources]:t.sources,image};
});
const clues:Record<string,string>={
 '입면도와 단면도':'건물 바깥 면을 정면에서 나타내는 도면과, 세로로 잘라 층 높이·계단·빛의 길을 보여 주는 도면을 함께 가리킨다.',
 '기둥과 보':'수직으로 힘을 전달하는 부재와 공간을 가로질러 힘을 옮기는 부재를 함께 가리킨다. 두 종류를 연결하면 열린 공간을 만들 수 있다.',
 '볼트와 돔':'아치형 단면을 길게 이어 만든 지붕과 둥근 곡면으로 여러 방향의 힘을 전달하는 지붕 구조를 함께 가리킨다.'
};
export const architectureQuestions:CurriculumQuestion[]=buildQuestionBank(architectureTopics).map(q=>{
 const topic=architectureTopics.find(t=>t.id===q.topicId)!;
 let prompt=q.prompt;
 if(q.id.endsWith('-identify')){const clue=clues[topic.title]??topic.summary.split(topic.title).join('이 대상');prompt=`다음 설명에 가장 알맞은 ${topic.kind==='person'?'인물':topic.kind==='movement'?'사조·접근':'개념'}은 무엇인가요?\n${clue}`;}
 return {...q,prompt,era:topic.era,provenance:'original'};
});
const vitruvius=architectureTopics.find(t=>t.title==='비트루비우스')!;
const vitruviusChecks=[
 {prompt:'비트루비우스의 저술과 전승을 이해한 설명으로 알맞은 것은?',options:['『건축십서』의 여러 권이 건축가·공공건축·기계 등을 다룬다.','현재의 로마 판테온을 직접 설계했다는 확실한 기록이 있다.','대표 저술의 제1권·제5권·제10권은 서로 무관한 세 건축물이다.','건축을 아름다움만의 문제로 보고 기술과 생활의 필요를 제외했다.'],reasons:['한 저술이 열 권으로 나뉘며 서로 다른 건축·기술 주제를 다룬다.','현재 판테온은 그의 활동 시대보다 뒤의 건물이다. 그의 설계작으로 표시하면 안 된다.','세 항목은 『건축십서』의 구성 권이며 건물의 이름이 아니다.','견고함·유용함·아름다움과 기술·환경을 함께 논했다.']},
 {prompt:'비트루비우스 카드 옆에 판테온 사진이 있을 때 가장 정확한 읽기는?',options:['고대 로마의 공간·구조를 비교하는 자료이며 그의 확인된 설계작은 아니다.','같은 로마 건물이므로 반드시 그가 설계한 작품이다.','사진의 건물이 그가 직접 쓴 열 권의 저술 전체를 뜻한다.','아름다운 돔이므로 이용과 견고함은 평가할 필요가 없다.'],reasons:['사진은 관련 비교 자료로 명시되어 있다. 저작과 시대를 구분해야 한다.','같은 문화권이라는 사실은 설계자를 입증하는 근거가 아니다.','글과 건축물은 다른 자료이며 열 권은 저술의 구성을 가리킨다.','건축의 사용과 구조를 아름다움과 함께 생각한 것이 핵심이다.']},
 {prompt:'견고함·유용함·아름다움을 교실 평가에 적용한 방법으로 가장 알맞은 것은?',options:['구조·사용 편의·공간 경험을 각각 관찰하고 서로 충돌하는 조건도 비교한다.','사진에서 아름다워 보이면 구조와 이용 편의를 자동으로 통과시킨다.','벽이 두꺼우면 모든 이용자에게 반드시 편리하다고 결론 낸다.','세 요소는 서로 관련이 없으므로 한 요소만 고르면 충분하다.'],reasons:['세 요소를 실제 조건 속에서 함께 검토한다는 뜻을 적용한 설명이다.','시각적 인상만으로 구조 성능이나 실제 사용의 편리함을 입증할 수 없다.','벽 두께는 이용자의 동선·접근성·빛 등의 모든 문제를 해결하지 않는다.','세 요소의 관계와 조정이 중요하므로 하나만으로 평가하지 않는다.']}
];
vitruviusChecks.forEach((item,i)=>{
 const shift=i%4;const options=[...item.options.slice(shift),...item.options.slice(0,shift)];const optionExplanations=[...item.reasons.slice(shift),...item.reasons.slice(0,shift)];
 architectureQuestions.push({id:`${vitruvius.id}-v2-evidence-${i+1}`,subject:'architecture',section:vitruvius.section,group:vitruvius.group,fineField:vitruvius.fineField,era:vitruvius.era,level:vitruvius.level,topicId:vitruvius.id,image:vitruvius.image,prompt:item.prompt,options,answer:(4-shift)%4,explanation:item.reasons[0],optionExplanations,provenance:'original'});
});
export const architectureCoverage=coverage('architecture',architectureTopics,architectureQuestions);
