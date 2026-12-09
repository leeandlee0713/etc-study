import type {Question,Topic} from '../../types';

export type ConceptAssessmentSeed={id:string;errors:{text:string;reason:string}[]};
export function parseConceptAssessments(text:string):ConceptAssessmentSeed[]{
 return text.trim().split('\n').filter(Boolean).map(line=>{
  const [id,...entries]=line.split('|');
  return {id,errors:entries.map(entry=>{const [text,reason]=entry.split('~');return{text,reason};})};
 });
}

/** Each distractor is a misconception about the target itself, not a term from another discipline. */
export function createConceptAssessments(topics:Topic[],seeds:ConceptAssessmentSeed[]):Question[]{
 return seeds.flatMap((seed,index)=>{
  const t=topics.find(topic=>topic.id===seed.id);
  if(!t||seed.errors.length!==3||seed.errors.some(error=>!error.text||!error.reason))throw new Error(`평가 원고 누락: ${seed.id}`);
  const truths=[...new Set([t.summary,...t.explanation])].filter(text=>text&&!/[?？]$/.test(text));
  if(truths.length<3)throw new Error(`평가 근거 부족: ${seed.id}`);
  const common={subject:t.subject,section:t.section,group:t.group,level:t.level,era:t.era,fineField:t.fineField,topicId:t.id,provenance:'original' as const,tag:'개념 적용 · 자체 제작'};
  const answer=index%4;
  const positive=seed.errors.map(error=>({text:error.text,reason:error.reason}));
  positive.splice(answer,0,{text:truths[0],reason:`정답 근거: ${truths[0]} ${truths[1]}`});
  const mistaken=seed.errors[(index+1)%3];
  const negative=truths.slice(0,3).map(text=>({text,reason:`옳은 설명이다. ${text}`}));
  negative.splice((answer+2)%4,0,{text:mistaken.text,reason:`잘못된 설명이므로 정답이다. ${mistaken.reason}`});
  return [
   {...common,id:`${t.id}-final-understanding`,prompt:`「${t.title}」을 이해한 내용으로 가장 적절한 것은?`,options:positive.map(o=>o.text),answer,explanation:positive[answer].reason,optionExplanations:positive.map(o=>o.reason)},
   {...common,id:`${t.id}-final-misconception`,prompt:`「${t.title}」에 관한 설명 중 고쳐야 할 것은?`,options:negative.map(o=>o.text),answer:(answer+2)%4,explanation:mistaken.reason,optionExplanations:negative.map(o=>o.reason)}
  ];
 });
}

const scienceFinalSeeds=parseConceptAssessments(`
sb-science-9|전압은 1초 동안 흐르는 전하량을 뜻하고 암페어로 나타낸다.~1초 동안 흐르는 전하량은 전류이며 단위는 A이다. 전압은 전하당 에너지 차이로 단위는 V이다.|저항이 일정한 옴성 소자에서 전압을 두 배로 하면 전류는 절반이 된다.~I=V/R이므로 저항이 같으면 전압과 전류는 비례한다. 전압을 두 배로 하면 전류도 두 배가 된다.|직렬 회로에서는 전하가 저항에서 소모되므로 저항을 지날수록 전류가 줄어든다.~정상 상태의 직렬 회로에서는 각 지점을 지나는 전류가 같다. 저항에서 전기에너지가 다른 형태로 바뀌며 전하 자체가 소모되지는 않는다.
sb-science-10|소리가 멀리 가려면 진동하는 공기 입자가 음원에서 듣는 사람까지 이동해야 한다.~공기 입자는 평형 위치 주변에서 진동하고 그 진동과 에너지가 이웃으로 전달된다. 소리의 전파와 공기의 전체 이동은 다르다.|같은 매질에서 진폭만 키우면 진동수가 높아져 음높이가 올라간다.~진폭은 주로 소리의 크기와 관계되고 음높이는 주파수와 관계된다. 진폭 증가가 주파수 증가를 뜻하지 않는다.|소리는 전자기파처럼 물질이 전혀 없는 진공에서도 전달된다.~소리는 물질의 진동이 전해지는 기계적 파동이므로 매질이 필요하다. 빛과 달리 진공에서는 전파되지 않는다.
sci-v2-basic-physics-35|일정한 자기장 속에 고정된 코일은 자기선속이 변하지 않아도 계속 유도전압을 만든다.~유도전압의 조건은 자기장이 존재한다는 사실만이 아니라 회로를 지나는 자기선속의 변화이다.|코일의 감은 수와 자기선속 변화량이 같으면 자석을 천천히 움직일수록 평균 유도전압의 크기가 커진다.~패러데이 법칙에서 평균 유도전압의 크기는 같은 선속 변화량을 변화에 걸린 시간으로 나눈 값에 비례한다. 시간이 길어지면 작아진다.|유도 전류는 자기선속의 변화를 더 키우는 방향으로만 흐르므로 외부 에너지 없이 운동을 계속 가속한다.~렌츠 법칙에 따라 유도 전류의 자기 효과는 그것을 만든 선속 변화에 반대하는 방향이다. 발전기의 전기 출력에는 기계적 에너지 공급이 필요하다.
`);

export const scienceFinalQuestions=(topics:Topic[]):Question[]=>createConceptAssessments(topics,scienceFinalSeeds);
