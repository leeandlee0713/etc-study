import type {Topic,Question,Reference} from '../../types';
import {movementChecks} from './movementChecks';
import {personChecks} from './personChecks';
import {conceptChecks} from './conceptChecks';

type Statement={text:string;reason:string};
type ExplainedQuestion=Question&{optionExplanations:string[]};
const sentenceFacts=(text:string)=>text.split(/(?<=[.!?])\s+/u).map(text=>text.trim()).filter(text=>text.length>=12&&!/[?？]$|보세요\.$|생각합니다\.$|살펴봅니다\.$|읽습니다\.$|구별해야 합니다\.$/.test(text));
const rank=(text:string,others:string[])=>others.filter(other=>other.length<text.length).length;
const spread=(text:string,others:string[])=>others.reduce((sum,other)=>sum+Math.abs(Math.log((other.length+1)/(text.length+1))),0);
function selectTrueOptions(candidates:Statement[],incorrect:string,targetRank:number):Statement[]{
 let selected:Statement[]=[],best=Infinity;
 for(let a=0;a<candidates.length-2;a++)for(let b=a+1;b<candidates.length-1;b++)for(let c=b+1;c<candidates.length;c++){
  const choice=[candidates[a],candidates[b],candidates[c]],texts=choice.map(value=>value.text);
  const score=Math.abs(rank(incorrect,texts)-targetRank)*2+spread(incorrect,texts);
  if(score<best){best=score;selected=choice;}
 }
 return selected;
}
export const philosophyAssessmentReferences:Record<string,Reference>={
 '묵가':{title:'Stanford Encyclopedia of Philosophy · Mohism',url:'https://plato.stanford.edu/entries/mohism/'},
 '법가':{title:'Stanford Encyclopedia of Philosophy · Legalism in Chinese Philosophy',url:'https://plato.stanford.edu/entries/chinese-legalism/'},
 '한비':{title:'Stanford Encyclopedia of Philosophy · Legalism in Chinese Philosophy',url:'https://plato.stanford.edu/entries/chinese-legalism/'},
 '명가':{title:'Stanford Encyclopedia of Philosophy · School of Names',url:'https://plato.stanford.edu/entries/school-names/'},
 '공손룡':{title:'Stanford Encyclopedia of Philosophy · School of Names',url:'https://plato.stanford.edu/entries/school-names/'},
 '중관학파':{title:'Stanford Encyclopedia of Philosophy · Nāgārjuna',url:'https://plato.stanford.edu/entries/nagarjuna/'},
 '나가르주나':{title:'Stanford Encyclopedia of Philosophy · Nāgārjuna',url:'https://plato.stanford.edu/entries/nagarjuna/'},
 '냐야학파':{title:'Stanford Encyclopedia of Philosophy · Epistemology in Classical Indian Philosophy',url:'https://plato.stanford.edu/archives/spr2015/entries/epistemology-india/'},
 '샹카라':{title:'Stanford Encyclopedia of Philosophy · Śaṅkara',url:'https://plato.stanford.edu/entries/shankara/'},
 '바수반두':{title:'Stanford Encyclopedia of Philosophy · Vasubandhu',url:'https://plato.stanford.edu/archives/spr2022/entries/vasubandhu/'},
 '원효':{title:'한국학중앙연구원 · 한국민족문화대백과사전 · 원효',url:'https://encykorea.aks.ac.kr/Article/E0040908'},
 '지눌':{title:'한국학중앙연구원 · 한국민족문화대백과사전 · 지눌',url:'https://encykorea.aks.ac.kr/Article/E0054108'},
 '도덕적 실재론':{title:'Stanford Encyclopedia of Philosophy · Moral Realism',url:'https://plato.stanford.edu/entries/moral-realism/'},
 '오류이론':{title:'Stanford Encyclopedia of Philosophy · Moral Anti-Realism',url:'https://plato.stanford.edu/archives/sum2024/entries/moral-anti-realism/index.html'}
};

/** These authored misconceptions concern the selected topic itself, rather than unrelated peer topics. */
export function makePhilosophyAssessments(topics:Topic[]):ExplainedQuestion[]{
 const rows=[movementChecks,personChecks,conceptChecks].flatMap(text=>text.trim().split('\n').filter(Boolean));
 const seen=new Set<string>();
 return rows.flatMap((line,index)=>{
  const [title,correct,...rawErrors]=line.split('|');
  const matches=topics.filter(topic=>topic.title===title);
  if(matches.length!==1||!correct||rawErrors.length!==3||seen.has(title))throw Error('철학 평가 원고 확인: '+title);
  seen.add(title);const topic=matches[0];
  const errors:Statement[]=rawErrors.map(value=>{const [text,reason]=value.split('~');if(!text||!reason)throw Error('철학 오답 해설 누락: '+title);return {text,reason};});
  const evidence=[topic.summary,...topic.explanation].filter(Boolean);
  const facts=new Map<string,Statement>();
  for(const source of evidence)for(const text of sentenceFacts(source))if(!facts.has(text))facts.set(text,{text,reason:`학습 내용과 맞는 설명이다. ${source}`});
  facts.set(correct,{text:correct,reason:`학습 내용과 맞는 설명이다. ${topic.summary}`});
  const positives=[...facts.values()];
  if(positives.length<3)throw Error('철학 참인 설명 부족: '+title);
  const positivePosition=index%4,negativePosition=(index+2)%4;
  const positiveOptions=errors.map(error=>({...error}));
  const desiredRank=(index*3)%4;
  const chosenCorrect=[...positives].sort((a,b)=>{
   const texts=errors.map(error=>error.text);
   return (Math.abs(rank(a.text,texts)-desiredRank)*2+spread(a.text,texts))-(Math.abs(rank(b.text,texts)-desiredRank)*2+spread(b.text,texts));
  })[0];
  positiveOptions.splice(positivePosition,0,chosenCorrect);
  const selectedError=errors[index%3];
  const negativeOptions=selectTrueOptions(positives,selectedError.text,(index+1)%4);
  negativeOptions.splice(negativePosition,0,{text:selectedError.text,reason:`학습 내용과 맞지 않으므로 정답이다. ${selectedError.reason}`});
  const shared={subject:'philosophy' as const,section:topic.section,group:topic.group,level:topic.level,era:topic.era,fineField:topic.fineField,topicId:topic.id,provenance:'original' as const};
  const make=(suffix:string,prompt:string,options:Statement[],answer:number):ExplainedQuestion=>{
   if(new Set(options.map(option=>option.text)).size!==4)throw Error('철학 보기 중복: '+title);
   return {...shared,id:`${topic.id}-assessment-${suffix}`,prompt,options:options.map(option=>option.text),answer,explanation:options[answer].reason,optionExplanations:options.map(option=>option.reason),tag:suffix==='understanding'?'개념 이해':'오개념 구별'};
  };
  return [make('understanding',`「${title}」의 핵심을 올바르게 이해한 설명은?`,positiveOptions,positivePosition),make('misconception',`「${title}」에 관한 설명 중 학습 내용과 맞지 않는 것은?`,negativeOptions,negativePosition)];
 });
}
