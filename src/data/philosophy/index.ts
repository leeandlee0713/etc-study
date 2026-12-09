import {josa} from '../../lib/korean';
import type{Topic,Question}from'../../types';
import base from'./base.json';
import{philosophyExpansion}from'./expansion';
import{biographies}from'./biographies';
import{makePhilosophyAssessments,philosophyAssessmentReferences}from'./topicAssessments';
const originals:Topic[]=(base as Topic[]).map(t=>{const{practice,...rest}=t;return{...rest,explanation:t.explanation.filter(x=>x!==t.summary)};});
const thematicConcepts:Record<string,string>={'형이상학':'여러 시대','심리철학':'근대·현대','인식론':'여러 시대','과학철학':'현대','사회철학':'근대·현대','윤리학':'여러 시대','메타윤리':'현대','정치철학':'여러 시대','언어철학':'현대','미학':'여러 시대','응용윤리':'현대'};
const focusedReferences:Record<string,{title:string;url:string}>={'바수반두':{title:'스탠퍼드 철학백과 · 바수반두의 생애와 논쟁',url:'https://plato.stanford.edu/entries/vasubandhu/'},'샹카라':{title:'스탠퍼드 철학백과 · 샹카라의 생애와 저술',url:'https://plato.stanford.edu/archives/spr2025/entries/shankara/'},'위르겐 하버마스':{title:'스탠퍼드 철학백과 · 하버마스의 생애와 사상',url:'https://plato.stanford.edu/entries/habermas/?hl=en-US'},'분석적 마르크스주의':{title:'스탠퍼드 철학백과 · 분석적 마르크스주의',url:'https://plato.stanford.edu/archives/spr2026/entries/marxism-analytical/'}};
function prepareTopic(t:Topic):Topic{
 if(philosophyAssessmentReferences[t.title])t={...t,sources:[philosophyAssessmentReferences[t.title],...t.sources.filter(source=>source.url!==philosophyAssessmentReferences[t.title].url)]};
 if(focusedReferences[t.title])t={...t,sources:[focusedReferences[t.title],...t.sources]};
 if(t.kind==='person'){
  const bio=biographies[t.title];if(!bio)throw new Error(`철학자 생애 누락: ${t.title}`);
  return{...t,subtitle:bio.subtitle,coreDetails:t.id.startsWith('phi-v2-')?t.explanation.slice(1):t.explanation,biographyDetails:[bio.detail]};
 }
 if(t.section==='철학개념'&&thematicConcepts[t.group]){
  const era=thematicConcepts[t.group];
  return{...t,group:`${era} · ${t.group}`,era,fineField:t.group,tags:[...(t.tags||[]),t.group],subtitle:era==='여러 시대'?'고대부터 현대까지 반복해서 논의된 주제를 분야별로 비교합니다.':`${era}의 논의를 중심으로 살펴봅니다.`};
 }
 return t;
}
export const philosophyTopics:Topic[]=[...originals,...philosophyExpansion].map(prepareTopic);
type ExplainedQuestion=Question&{optionExplanations:string[]};
function hash(s:string){let h=0;for(const c of s)h=Math.imul(h,31)+c.charCodeAt(0)|0;return h>>>0;}
const makeBank=():ExplainedQuestion[]=>{
 const out:ExplainedQuestion[]=[];
 for(const t of philosophyTopics){
  const rivals=philosophyTopics.filter(o=>o.id!==t.id&&o.section===t.section&&o.group===t.group&&o.era===t.era&&o.level===t.level&&o.fineField===t.fineField&&o.title!==t.title).sort((a,b)=>hash(t.id+a.id)-hash(t.id+b.id)).slice(0,3);
  if(rivals.length<3)continue;
  const opts=[t,...rivals].sort((a,b)=>hash(t.id+a.id+'o')-hash(t.id+b.id+'o'));
  const clues=[t.summary,...t.explanation].filter((s,i,a)=>s&&a.indexOf(s)===i);
  for(let i=0;i<Math.min(3,clues.length);i++){
   const clue=clues[i].replaceAll(t.title,t.kind==='person'?'이 인물':t.kind==='movement'?'이 사조':'이 개념');
   out.push({id:`${t.id}-v2-fact-${i}`,subject:'philosophy',section:t.section,group:t.group,level:t.level,era:t.era,fineField:t.fineField,topicId:t.id,prompt:`${t.section} · ${t.group}\n${clue}\n이 설명이 가리키는 ${josa(t.kind==='person'?'철학자':t.kind==='movement'?'사조':'개념','은/는')}?`,options:opts.map(o=>o.title),answer:opts.findIndex(o=>o.id===t.id),explanation:`‘${t.title}’의 근거: ${clues[i]}`,optionExplanations:opts.map(o=>o.id===t.id?`정답의 근거: ${clues[i]}`:`‘${o.title}’은 ${o.summary}`)});
  }
  const descriptions=opts.map(o=>o.summary);
  if(new Set(descriptions).size===4)out.push({id:`${t.id}-v2-description`,subject:'philosophy',section:t.section,group:t.group,level:t.level,era:t.era,fineField:t.fineField,topicId:t.id,prompt:`‘${t.title}’을 설명한 것으로 가장 적절한 것은?`,options:descriptions,answer:opts.findIndex(o=>o.id===t.id),explanation:t.summary,optionExplanations:opts.map(o=>`‘${o.title}’에 대한 설명입니다. ${o.explanation[0]||o.summary}`)});
 }
 return out;
};
export const philosophyQuestions:ExplainedQuestion[]=[...makeBank(),...makePhilosophyAssessments(philosophyTopics)];
export const philosophyCoverage={topics:philosophyTopics.length,questions:philosophyQuestions.length,sections:['시대별 철학사조','철학자','철학개념'].map(section=>({section,topics:philosophyTopics.filter(t=>t.section===section).length,questions:philosophyQuestions.filter(q=>q.section===section).length})),groups:[...new Set(philosophyTopics.map(t=>`${t.section}|${t.group}`))].map(key=>{const[section,group]=key.split('|');return{section,group,topics:philosophyTopics.filter(t=>t.section===section&&t.group===group).length,questions:philosophyQuestions.filter(q=>q.section===section&&q.group===group).length};}),notes:['사조54개·인물80명·개념177개를 수록했습니다.','기존 학습 ID를 보존하고 획일적인 실습 문구를 제거했습니다.','서로 다른 항목을 비교하는 문항은 분야·시대·난이도가 같은 항목만 사용합니다. 비교할 항목이 부족한 111개 주제에는 그 주제 자체의 오개념과 개별 해설을 작성한 222문항을 추가했습니다.','시대를 가로지르는 개념은 특정 시대에 억지로 귀속시키지 않고 여러 시대로 표시합니다.']};
