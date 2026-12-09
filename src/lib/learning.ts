import type {AppData,Question,Result,ReviewItem,Topic} from '../types';
export const questionBaseId=(id:string)=>id.replace(/:(typed|cloze|meaning|term|year|era|mismatch|original|correct|incorrect|form)(:\d+)?$/,'');
export function masteryCount(data:AppData,id:string){return data.mastery?.[id]??0;}
export function isMastered(data:AppData,id:string){return masteryCount(data,id)>=2;}
export function isDone(data:AppData,id:string){return isMastered(data,id)||data.completed.includes(id);}
const assessmentIndexes=new WeakMap<Topic[],{byId:Map<string,Topic>;events:Map<string,string[]>;lc:Map<string,string>}>();
export function assessedTopicIds(question:Question,topics:Topic[]):string[]{
 let index=assessmentIndexes.get(topics);
 if(!index){index={byId:new Map(),events:new Map(),lc:new Map()};for(const topic of topics){index.byId.set(topic.id,topic);if(topic.subject==='history'){const event=topic.tags?.find(tag=>tag.startsWith('history-event-'));if(event)index.events.set(event,[...index.events.get(event)??[],topic.id]);}if(topic.subject==='english'&&topic.section==='토익 LC')index.lc.set(topic.group,topic.id);}assessmentIndexes.set(topics,index);}
 const direct=question.topicId??questionBaseId(question.id);
 const ids=new Set([direct,...(question.subject==='korean'&&question.section==='논리학'?question.theoryIds??[]:[])]);
 if(question.subject==='history'){
  const event=index.byId.get(direct)?.tags?.find(tag=>tag.startsWith('history-event-'));
  if(event)for(const id of index.events.get(event)??[])ids.add(id);
 }
 if(question.subject==='english'&&question.section==='토익 LC'&&question.part){
  const guide=index.lc.get(`Part ${question.part}`);
  if(guide)ids.add(guide);
 }
 return [...ids];
}
const days=[1,3,7];
function dueFrom(iso:string,daysLater:number){return new Date(Date.parse(iso)+daysLater*86400000).toISOString();}
export function recordResult(data:AppData,result:Result):AppData{
 if(data.results.some(r=>r.id===result.id))return data;
 const mastery={...data.mastery},reviews=[...(data.reviews??[])];
 for(const a of result.answers){
  const topicId=a.topicId??questionBaseId(a.id),questionId=questionBaseId(a.id);
  if(a.ok&&!a.hintUsed)for(const id of new Set([topicId,...a.assessedTopicIds??[]]))mastery[id]=(mastery[id]??0)+1;
  const old=reviews.findIndex(r=>r.questionId===questionId);
  if(!a.ok){const review:ReviewItem={questionId,topicId,subject:result.subject,section:result.section,group:a.group??result.section,wrongAt:result.date,dueAt:dueFrom(result.date,1),step:0,correctCount:0};if(old>=0)reviews[old]=review;else reviews.push(review);}
  else if(old>=0&&Date.parse(reviews[old].dueAt)<=Date.parse(result.date)){
   const previous=reviews[old],step=Math.min(3,previous.step+1) as ReviewItem['step'];
   reviews[old]={...previous,step,correctCount:previous.correctCount+1,dueAt:step===3?result.date:dueFrom(previous.wrongAt,days[step])};
  }
 }
 return {...data,results:[result,...data.results],mastery,reviews};
}
export function dueReviews(data:AppData,subject?:string,section?:string,now=Date.now()){return (data.reviews??[]).filter(r=>r.step<3&&Date.parse(r.dueAt)<=now&&(!subject||r.subject===subject)&&(!section||r.section===section));}
export function recentQuestionIds(data:AppData,subject:string,section:string){return data.results.filter(r=>r.subject===subject&&r.section===section).slice(0,3).flatMap(r=>r.answers.flatMap(a=>[questionBaseId(a.id),a.topicId??'',a.learningItemId??''])).filter(Boolean);}
export function weaknessRows(data:AppData){const rows=new Map<string,{subject:string;section:string;group:string;correct:number;total:number}>();for(const r of data.results)for(const a of r.answers){const group=a.group??r.section,key=[r.subject,r.section,group].join('|'),row=rows.get(key)??{subject:r.subject,section:r.section,group,correct:0,total:0};row.total++;if(a.ok)row.correct++;rows.set(key,row);}return [...rows.values()].sort((a,b)=>a.correct/a.total-b.correct/b.total||b.total-a.total);}
export function questionFeedback(q:Question){return [q.explanation,...(q.optionExplanations??[]).map((r,i)=>`${String.fromCharCode(65+i)}. ${r}`)].join('\n');}
