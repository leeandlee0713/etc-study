import type { CurriculumQuestion, CurriculumTopic } from './curriculumEngine';
export type Misconception={text:string;reason:string};
export type MovementAssessment={title:string;perspective:string;errors:Misconception[]};
export function parseMovementAssessments(text:string):MovementAssessment[]{return text.trim().split('\n').filter(Boolean).map(line=>{const[title,perspective,...entries]=line.split('|');return{title,perspective,errors:entries.map(entry=>{const[text,reason]=entry.split('~');return{text,reason}})}})}
export function movementQuestions(topics:CurriculumTopic[],seeds:MovementAssessment[]):CurriculumQuestion[]{
 return seeds.flatMap((seed,i)=>{
  const t=topics.find(t=>t.kind==='movement'&&t.title===seed.title);if(!t||seed.errors.length!==3||seed.errors.some(e=>!e.text||!e.reason))throw Error(`사조 문항 원고 확인: ${seed.title}`);
  const position=i%4;const common={subject:t.subject,section:t.section,group:t.group,fineField:t.fineField,era:t.era,level:t.level,topicId:t.id,image:t.image,provenance:'original' as const};
  const create=(suffix:string,prompt:string,correct:string):CurriculumQuestion=>{const opts=seed.errors.map(e=>({text:e.text,reason:e.reason}));opts.splice(position,0,{text:correct,reason:`정답. ${t.summary} ${seed.perspective}`});return{...common,id:`${t.id}-assessment-${suffix}`,prompt,options:opts.map(o=>o.text),answer:position,explanation:`${t.summary} ${seed.perspective}`,optionExplanations:opts.map(o=>o.reason)}};
  const detail=t.explanation.find(e=>e!==t.summary&&!/[?？]$/.test(e))??t.summary;
  const error=seed.errors[i%3];const negative=[{text:t.summary,reason:`옳은 설명이다. ${t.summary}`},{text:detail,reason:`옳은 설명이다. ${detail}`},{text:seed.perspective,reason:`옳은 관점이다. ${seed.perspective}`}];negative.splice(position,0,{text:error.text,reason:`잘못된 설명이므로 정답이다. ${error.reason}`});
  return[create('feature',`「${t.title}」의 핵심 특징을 가장 정확하게 설명한 것은?`,t.summary),create('interpretation',`「${t.title}」을 학습할 때 적절한 이해 방식은?`,seed.perspective),{...common,id:`${t.id}-assessment-error`,prompt:`「${t.title}」에 대한 설명 중 잘못된 것은?`,options:negative.map(o=>o.text),answer:position,explanation:error.reason,optionExplanations:negative.map(o=>o.reason)}];
 });
}
const genericWork=/^(자화상$|초상화$|풍경$|정물$|교향곡|피아노|현악|바이올린|첼로|협주곡|소나타|미사|레퀴엠|마태|마가|요한|모음곡|전주곡|연습곡|푸가|행진곡|오르간|무반주|녹턴|발라드|폴로네즈|왈츠|즉흥곡)/;
export function personWorkQuestions(topics:CurriculumTopic[]):CurriculumQuestion[]{
 const persons=topics.filter(t=>t.kind==='person'&&t.representativeWorks?.length===3);
 return persons.flatMap((t,i)=>{
  const own=t.representativeWorks!;
  const peers=persons.filter(p=>p.id!==t.id&&p.fineField===t.fineField&&p.era===t.era&&p.level===t.level&&!p.representativeWorks!.some(w=>own.includes(w)));
  const peer=peers.find(p=>p.representativeWorks!.some(w=>!genericWork.test(w)));
  if(!peer)return[];const foreign=peer.representativeWorks!.find(w=>!genericWork.test(w))!;
  const correctOwn=own.find(w=>!genericWork.test(w));if(!correctOwn)return[];
  const common={subject:t.subject,section:t.section,group:t.group,fineField:t.fineField,era:t.era,level:t.level,topicId:t.id,image:t.image,provenance:'original' as const};
  const answer=i%4;
  const first=own.map((_,index)=>({text:own.map((w,j)=>j===index?foreign:w).map(w=>`『${w}』`).join(' · '),reason:`『${foreign}』은 ${peer.title}의 대표 작업이다. ${t.title}의 학습 목록은 ${own.map(w=>`『${w}』`).join(', ')}이다.`}));first.splice(answer,0,{text:own.map(w=>`『${w}』`).join(' · '),reason:`세 작품 모두 ${t.title}의 대표 작업이다. ${t.coreDetails?.[0]??t.summary}`});
  const second=own.map(w=>({text:`『${w}』`,reason:`${t.title}의 대표 작업에 해당한다. ${t.coreDetails?.[0]??t.summary}`}));second.splice(answer,0,{text:`『${foreign}』`,reason:`${peer.title}의 작업이므로 ${t.title}의 대표작으로 잘못 연결되었다.`});
  const correctLink=`${t.title} — 『${correctOwn}』 / ${peer.title} — 『${foreign}』`;
  const third=[{text:`${t.title} — 『${foreign}』 / ${peer.title} — 『${correctOwn}』`,reason:'두 작품의 귀속이 모두 서로 바뀌었다.'},{text:`${t.title} — 『${correctOwn}』 / ${t.title} — 『${foreign}』`,reason:`두 번째 작품 『${foreign}』의 작가는 ${peer.title}이다.`},{text:`${peer.title} — 『${correctOwn}』 / ${peer.title} — 『${foreign}』`,reason:`첫 번째 작품 『${correctOwn}』의 작가는 ${t.title}이다.`}];third.splice(answer,0,{text:correctLink,reason:`두 연결 모두 맞다. ${t.title}: ${t.summary} ${peer.title}: ${peer.summary}`});
  return[{...common,id:`${t.id}-assessment-works`,prompt:`「${t.title}」의 대표작·주요 작업만 묶은 것은?`,options:first.map(o=>o.text),answer,explanation:first[answer].reason,optionExplanations:first.map(o=>o.reason)},{...common,id:`${t.id}-assessment-attribution`,prompt:`「${t.title}」의 대표작으로 잘못 연결된 것은?`,options:second.map(o=>o.text),answer,explanation:second[answer].reason,optionExplanations:second.map(o=>o.reason)},{...common,id:`${t.id}-assessment-pair`,prompt:`같은 분야·시대의 두 인물과 작품의 연결 중 올바른 것은?`,options:third.map(o=>o.text),answer,explanation:third[answer].reason,optionExplanations:third.map(o=>`${o.reason} 올바른 연결: ${correctLink}`)}] as CurriculumQuestion[];
 });
}
export type PersonAssessment={title:string;errors:Misconception[]};
export function parsePersonAssessments(text:string):PersonAssessment[]{return text.trim().split('\n').filter(Boolean).map(line=>{const[title,...entries]=line.split('|');return{title,errors:entries.map(entry=>{const[text,reason]=entry.split('~');return{text,reason}})}})}
export function personMisconceptionQuestions(topics:CurriculumTopic[],seeds:PersonAssessment[]):CurriculumQuestion[]{
 return seeds.flatMap((seed,i)=>{
  const t=topics.find(t=>t.kind==='person'&&t.title===seed.title);if(!t||seed.errors.length!==3||seed.errors.some(e=>!e.text||!e.reason))throw Error(`인물 문항 원고 확인: ${seed.title}`);
  const correct=t.coreDetails?.[0]??t.summary;const answer=i%4;const common={subject:t.subject,section:t.section,group:t.group,fineField:t.fineField,era:t.era,level:t.level,topicId:t.id,image:t.image,provenance:'original' as const};
  const positive=seed.errors.map(e=>({text:e.text,reason:e.reason}));positive.splice(answer,0,{text:correct,reason:`옳은 설명이다. ${correct} ${t.coreDetails?.[2]??t.summary}`});
  const error=seed.errors[i%3];const negative=[{text:t.summary,reason:`옳은 설명이다. ${t.summary}`},{text:t.biographyDetails?.[0]??t.explanation[1],reason:`생애의 올바른 설명이다. ${t.biographyDetails?.join(' ')}`},{text:t.coreDetails?.[1]??t.explanation[2],reason:`대표 작업의 올바른 연결이다. ${t.coreDetails?.[1]}`}];negative.splice(answer,0,{text:error.text,reason:`틀린 설명이므로 정답이다. ${error.reason}`});
  return[{...common,id:`${t.id}-assessment-person-concept`,prompt:`「${t.title}」의 작업 방식을 가장 정확하게 설명한 것은?`,options:positive.map(o=>o.text),answer,explanation:positive[answer].reason,optionExplanations:positive.map(o=>o.reason)},{...common,id:`${t.id}-assessment-person-error`,prompt:`「${t.title}」의 생애·작업에 대한 설명 중 잘못된 것은?`,options:negative.map(o=>o.text),answer,explanation:error.reason,optionExplanations:negative.map(o=>o.reason)}] as CurriculumQuestion[];
 });
}
