import type {Topic,Question,Level,Reference} from '../../types';
import {scienceBusinessTopics,scienceBusinessQuestions} from '../scienceBusiness';
export type BusinessTopic=Topic & {application:string;applicationKind:'illustrative'|'documented'};
export type AppliedQuestion=Question & {optionExplanations?:string[]};
export const originalBusinessTopics:BusinessTopic[]=scienceBusinessTopics.filter(t=>t.subject==='business').map(({examples,...t})=>({...t,application:examples?.[0]?.text??t.explanation[1],applicationKind:'illustrative' as const}));
export const originalBusinessQuestions:AppliedQuestion[]=scienceBusinessQuestions.filter(q=>q.subject==='business');
export function rows(section:string,group:string,prefix:string,content:string,extraSources:Reference[]=[]):BusinessTopic[]{
 const sources=[...(originalBusinessTopics.find(t=>t.group===group)?.sources??[]),...extraSources];
 return content.trim().split('\n').filter(Boolean).map((line,i)=>{
  const [title,summary,detail,application,limit,rawLevel]=line.split('|');
  if(!title||!summary||!detail||!application||!limit)throw new Error('Incomplete business topic '+title);
  const level=(rawLevel?Number(rawLevel):Math.min(4,Math.floor(i/5)+1)) as Level;
  return {id:`biz-v2-${prefix}-${String(i+1).padStart(2,'0')}`,subject:'business',section,group,title,summary,level,kind:section==='시대별 사조'?'movement':'concept',application,applicationKind:'illustrative',explanation:[summary,detail,limit],sources,practice:`${application} 이 판단에 필요한 자료와 놓치기 쉬운 비용을 각각 하나씩 적어 보세요.`,tags:[group,section,'v2']};
 });
}
export function questionRows(topics:BusinessTopic[],prefix:string,content:string):AppliedQuestion[]{
 return content.trim().split('\n').filter(Boolean).map((line,i)=>{
  const [title,prompt,correct,a,b,c,explanation]=line.split('|');
  const topic=topics.find(t=>t.title===title); if(!topic||!explanation)throw new Error('Invalid business question '+title);
  const answer=i%4;const options=[a,b,c];options.splice(answer,0,correct);
  return {id:`biz-v2-q-${prefix}-${String(i+1).padStart(3,'0')}`,subject:'business',section:topic.section,group:topic.group,level:topic.level,topicId:topic.id,prompt,options,answer,explanation};
 });
}
