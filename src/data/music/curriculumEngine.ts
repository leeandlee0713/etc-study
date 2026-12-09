import type { Topic, Question, Media, Reference, SubjectId, Level } from '../../types';
export type CurriculumTopic=Topic&{fineField:string;coreDetails?:string[];biographyDetails?:string[];representativeWorks?:string[]};
export type CurriculumQuestion=Question&{fineField:string;optionExplanations:string[]};
export type CurriculumMedia=Media&{related?:boolean};
export type LessonSeed={title:string;era:string;field:string;level:Level;definition:string;detail:string;application:string;imageKey?:string};
export type PersonSeed={title:string;era:string;field:string;level:Level;signature:string;works:string[];technique:string;influence:string;context:string;origin:string;turn:string;peers:string;career:string;imageKey?:string};
const sections={movement:'시대별 사조',person:'주요 인물',concept:'핵심개념'};
export function lessons(subject:SubjectId,kind:'movement'|'concept',seeds:LessonSeed[],source:Reference,media:Record<string,Media>):CurriculumTopic[]{
 return seeds.map((s,i)=>({id:`${subject}-v2-${kind}-${i+1}`,subject,section:sections[kind],group:s.field,fineField:s.field,title:s.title,era:s.era,level:s.level,kind,summary:s.definition,explanation:[s.definition,s.detail,s.application],practice:s.application,tags:[s.field,s.era,`단계 ${s.level}`],sources:[source],image:referenceImage(s.imageKey,media)}));
}
export function people(subject:SubjectId,seeds:PersonSeed[],source:Reference,media:Record<string,Media>):CurriculumTopic[]{
 return seeds.map((s,i)=>({id:`${subject}-v2-person-${i+1}`,subject,section:sections.person,group:s.field,fineField:s.field,title:s.title,era:s.era,level:s.level,kind:'person',summary:s.signature,explanation:[s.signature,s.technique,s.influence],practice:s.context,coreDetails:[s.technique,`대표작·주요 작업으로 ${s.works.map(w=>`『${w}』`).join(', ')}을 살펴볼 수 있다.`,s.influence,s.context],biographyDetails:[s.origin,s.turn,s.peers,s.career],representativeWorks:s.works,tags:[s.field,s.era,`단계 ${s.level}`],sources:[source],image:referenceImage(s.imageKey,media)}));
}
function referenceImage(key:string|undefined,media:Record<string,Media>):CurriculumMedia|undefined{
 if(!key)return undefined;const related=key.startsWith('related:');const img=media[related?key.slice(8):key];if(!img)return undefined;
 return {...img,related,title:related?`관련 시대·기법을 비교하는 참고 자료 · ${img.title}`:img.title};
}
export function mergeLegacy(subject:SubjectId,legacy:Topic[],additions:CurriculumTopic[],personDetails:CurriculumTopic[]):CurriculumTopic[]{
 const byTitle=new Map(personDetails.map(t=>[t.title,t]));
 const base=legacy.filter(t=>t.subject===subject).map(t=>{
  const p=byTitle.get(t.title);const merged={...t,fineField:p?.fineField??t.group,tags:[...(t.tags??[]),p?.fineField??t.group]};
  if(p)return {...merged,group:p.group,era:p.era,subtitle:t.era,level:p.level,coreDetails:p.coreDetails,biographyDetails:p.biographyDetails,representativeWorks:p.representativeWorks,practice:p.practice};
  if(t.title==='비트루비우스'&&t.image)return {...merged,image:{...t.image,related:true,title:`고대 로마 건축 비교 자료 · ${t.image.title}`}};
  return merged;
 });
 const names=new Set(base.map(t=>t.title));return [...base,...additions.filter(t=>!names.has(t.title)),...personDetails.filter(t=>!names.has(t.title))];
}
export function buildQuestionBank(topics:CurriculumTopic[]):CurriculumQuestion[]{
 return topics.flatMap((t,index)=>{
  const pool=topics.filter(p=>p.section===t.section&&p.fineField===t.fineField&&p.era===t.era&&p.level===t.level&&p.id!==t.id&&p.summary!==t.summary).sort((a,b)=>a.id.localeCompare(b.id));
  const wrong=pool.slice(0,3);if(wrong.length<3)return [];
  const answer=index%4,ordered=[...wrong];ordered.splice(answer,0,t);
  const optionExplanations=ordered.map(p=>p.id===t.id?`정답: ${p.summary} ${p.explanation[1]??''}`:`${p.title}: ${p.summary} 따라서 제시된 설명의 답과 구별된다.`);
  const options=ordered.map(p=>p.title);const explanation=t.explanation.join(' ');
  const common={subject:t.subject,section:t.section,group:t.group,fineField:t.fineField,era:t.era,level:t.level,topicId:t.id,image:t.image,explanation};
  const out:CurriculumQuestion[]=[{...common,id:`${t.id}-v2-identify`,prompt:`다음 설명에 가장 알맞은 ${t.kind==='person'?'인물':t.kind==='movement'?'사조·흐름':'개념'}은 무엇인가요?\n${t.summary}`,options,answer,optionExplanations},{...common,id:`${t.id}-v2-meaning`,prompt:`「${t.title}」을 설명한 내용으로 가장 알맞은 것은?`,options:ordered.map(p=>p.summary),answer,optionExplanations:ordered.map(p=>p.id===t.id?`정답: ${t.explanation[1]??t.summary}`:`이 설명은 ${p.title}에 해당한다. ${t.title}의 핵심은 ${t.summary}`)}];
  if(t.kind==='movement'){
   const other=wrong;const linked=ordered.map((p,i)=>p.id===t.id?`${p.title} — ${p.summary}`:`${p.title} — ${other[(other.indexOf(p)+1)%other.length].summary}`);
   out.push({...common,id:`${t.id}-v2-association`,prompt:'사조·흐름과 핵심 특징의 연결이 올바른 것은?',options:linked,answer,optionExplanations:ordered.map(p=>`${p.title}의 올바른 설명: ${p.summary}`)});
  }
  return out;
 });
}
export function coverage(subject:SubjectId,topics:CurriculumTopic[],questions:CurriculumQuestion[]){
 const actual=Object.fromEntries(['movement','person','concept'].map(kind=>[kind,topics.filter(t=>t.kind===kind).length]));
 return{subject,targets:{movement:40,person:80,concept:120,questionsPerSection:100},actual,topics:topics.length,questions:questions.length,sections:Object.fromEntries(Object.values(sections).map(section=>[section,{topics:topics.filter(t=>t.section===section).length,questions:questions.filter(q=>q.section===section).length}])),personDetails:topics.filter(t=>t.kind==='person'&&t.coreDetails?.length===4&&t.biographyDetails?.length===4).length,images:topics.filter(t=>t.image).length,masteryNote:'학습 항목과 평가 은행의 실제 수록 범위다. 목록 완주가 전문 실기·연구 역량의 자동 취득을 뜻하지 않는다.'};
}
export function parseLessons(text:string):LessonSeed[]{return text.trim().split('\n').filter(Boolean).map(line=>{const[title,era,field,level,definition,detail,application,imageKey]=line.split('|');return{title,era,field,level:Number(level)as Level,definition,detail,application,imageKey}})}
export function parsePeople(text:string):PersonSeed[]{return text.trim().split('\n').filter(Boolean).map(line=>{const[title,era,field,level,signature,works,technique,influence,context,origin,turn,peers,career,imageKey]=line.split('|');return{title,era,field,level:Number(level)as Level,signature,works:works.split('·'),technique,influence,context,origin,turn,peers,career,imageKey}})}
