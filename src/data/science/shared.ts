import type {Topic,Question,Level,Reference} from '../../types';
import {scienceBusinessTopics,scienceBusinessQuestions} from '../scienceBusiness';
export type ScienceTopic=Topic & {application:string};
export type AppliedQuestion=Question & {optionExplanations?:string[]};
export const originalScienceTopics:ScienceTopic[]=scienceBusinessTopics.filter(t=>t.subject==='science').map(({examples,...t})=>({...t,application:examples?.[0]?.text??t.explanation[1]}));
export const originalScienceQuestions:AppliedQuestion[]=scienceBusinessQuestions.filter(q=>q.subject==='science');
export function rows(section:string,group:string,prefix:string,content:string,extraSources:Reference[]=[]):ScienceTopic[]{
 const sources=[...(originalScienceTopics.find(t=>t.group===group)?.sources??[]),...extraSources];
 return content.trim().split('\n').filter(Boolean).map((line,i)=>{
  const [title,summary,detail,application,limit,rawLevel]=line.split('|');
  if(!title||!summary||!detail||!application||!limit)throw new Error('Incomplete science topic '+title);
  const level=(rawLevel?Number(rawLevel):Math.min(4,Math.floor(i/10)+1)) as Level;
  return {id:`sci-v2-${prefix}-${String(i+1).padStart(2,'0')}`,subject:'science',section,group,title,summary,level,kind:'concept',application,explanation:[summary,detail,limit],sources,practice:`${application} 여기서 관찰할 수 있는 값과 바꾸면 안 되는 조건을 각각 하나씩 적어 보세요.`,tags:[group,section,'v2']};
 });
}
export function questionRows(topics:ScienceTopic[],prefix:string,content:string):AppliedQuestion[]{
 return content.trim().split('\n').filter(Boolean).map((line,i)=>{
  const [title,prompt,correct,a,b,c,explanation]=line.split('|');
  const topic=topics.find(t=>t.title===title); if(!topic||!explanation)throw new Error('Invalid science question '+title);
  const answer=i%4;const options=[a,b,c]; options.splice(answer,0,correct);
  return {id:`sci-v2-q-${prefix}-${String(i+1).padStart(3,'0')}`,subject:'science',section:topic.section,group:topic.group,level:topic.level,topicId:topic.id,prompt,options,answer,explanation};
 });
}
