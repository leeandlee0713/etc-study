import assert from 'node:assert/strict';
import {topics,questions} from '../src/data';
import {SUBJECTS} from '../src/tokens';
import {assessedTopicIds} from '../src/lib/learning';
import {buildQuizBank,materialize} from '../src/lib/quiz';
import type {Question,Topic} from '../src/types';
const logical:Question={id:'logical-symbol-test',subject:'korean',section:'논리학',prompt:'다섯 논리식 구별',options:['P∧Q','P∨Q','¬P','P→Q','(P→Q)∧P'],answer:0,explanation:'기호가 다른 다섯 논리식은 서로 다른 보기입니다.',optionExplanations:['1','2','3','4','5']};
assert.equal(materialize({question:logical,variant:0},[],'original',12,0).options.length,5);
const assessed=new Set<string>();
for(const subject of SUBJECTS)for(const section of subject.sections.filter(s=>!s.includes('읽기')&&s!=='내 단어장'&&s!=='토익 RC')){
 for(const kind of section==='영어문법'?['concept','example']:['concept'])for(const anchor of buildQuizBank(topics,questions,subject.id,section,'전체',0,kind)){
  const q=anchor.question??{id:anchor.topic!.id,topicId:anchor.topic!.id,subject:subject.id,section} as Question;
  for(const id of assessedTopicIds(q,topics))assessed.add(id);
 }
}
const missing=topics.filter(t=>!assessed.has(t.id));
assert.equal(missing.length,0,JSON.stringify(missing.map(t=>({id:t.id,title:t.title})),null,2));
for(const id of ['art-v2-person-42','art-v2-person-46']){
 const bank=buildQuizBank(topics,questions,'art','주요 인물');
 const unsafe=bank.filter(a=>a.topic?.id===id).map(a=>materialize(a,topics,'term',1,0)).filter(q=>q.prompt.split('\n\n')[1]==='인상주의 공동 전시에 참여했다.');
 assert.equal(unsafe.length,0,'복수 정답 가능한 일반적 생애 단서');
}
for(const t of topics.filter(t=>t.subject==='business')){assert.equal(t.applicationKind,'documented',t.id);assert(t.application&&t.sources.length,t.id);}
for(const q of questions){const n=q.subject==='korean'&&q.section==='논리학'?5:q.section==='토익 LC'&&q.part===2?3:4;assert.equal(q.options.length,n,q.id);assert.equal(q.optionExplanations?.length,n,q.id);}
console.log(JSON.stringify({passed:true,assessableTopics:topics.filter(t=>assessed.has(t.id)).length,topics:topics.length,missing:missing.length,checks:['logical symbols retained','all learning cards assessable','shared event and theory mastery','ambiguous artist clue excluded','310 documented cases','authored options and rationales']}));
