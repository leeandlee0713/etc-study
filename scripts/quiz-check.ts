import assert from 'node:assert/strict';
import {topics,questions} from '../src/data';
import {createAnchors,materialize,learningItemId,buildQuizBank,quizModes} from '../src/lib/quiz';
import {recentQuestionIds} from '../src/lib/learning';
import {emptyData} from '../src/lib/store';
import type {Topic,Result} from '../src/types';
const fixtures:Topic[]=Array.from({length:80},(_,i)=>({id:`test-${i}`,subject:'science',section:'기초상식',group:'물리',fineField:'운동',level:1,kind:'concept',title:`용어 ${i}`,summary:`서로 다른 상태 ${i}을 측정하는 기준입니다.`,explanation:[`관측 ${i}을 기록합니다.`,`조건 ${i}에서 비교합니다.`],sources:[]}));
const prior:string[]=[];
for(let round=0;round<4;round++){
 const set=createAnchors(fixtures,[],'science','기초상식','전체',0,'concept',round+11,undefined,{recentIds:prior});
 assert.equal(set.length,20);assert.equal(new Set(set.map(learningItemId)).size,20);
 assert(set.every(a=>!prior.includes(a.topic!.id)),'최근 세 세트에 없는 항목을 우선 선택');prior.push(...set.map(learningItemId));
}
const due=createAnchors(fixtures,[],'science','기초상식','전체',0,'concept',2,undefined,{recentIds:prior,dueIds:['test-0']});assert.equal(learningItemId(due[0]),'test-0');
const two=createAnchors(fixtures,[],'science','기초상식','전체',0,'concept',4,['test-0:term:0','test-10:term:0']);assert.deepEqual(new Set(two.map(learningItemId)),new Set(['test-0','test-10']));
const wrongField={...fixtures[0],id:'wrong-field',title:'다른 분야 보기',fineField:'생명'};const withOther=[...fixtures,wrongField];
for(const mode of ['term','meaning'])for(let seed=1;seed<=12;seed++){const q=materialize({topic:fixtures[0],variant:0},withOther,mode,seed,0);assert(!q.options.includes(wrongField.title));assert.equal(q.options.length,4);assert.equal(q.optionExplanations?.length,4);}
for(const difficulty of ['기초','PSAT형','LEET형']){const set=createAnchors(topics,questions,'korean','논리학','전체',0,'concept',57,undefined,{difficulty});assert.equal(set.length,20,difficulty);assert.equal(new Set(set.map(learningItemId)).size,20);}
let forms=0;
for(const section of ['영단어','영어문법','토익 LC'])for(const kind of section==='영어문법'?['concept','example']:['concept']){
 const set=createAnchors(topics,questions,'english',section,'전체',0,kind,47);assert.equal(set.length,section==='토익 LC'?8:20);assert.equal(new Set(set.map(learningItemId)).size,set.length);
 for(const mode of quizModes('english',section,kind))for(const [i,a]of set.entries()){
  const q=materialize(a,topics,mode.id,47,i);assert.equal(q.options.length,q.part===2?3:4);assert.equal(q.optionExplanations?.length,q.options.length);assert.equal(new Set(q.options).size,q.options.length);forms++;
  if(mode.id==='cloze'){const sentence=q.prompt.split('\n\n')[1].split('\n')[0];assert(sentence.includes('________'));assert(!/[A-Za-z]________|________[A-Za-z]/.test(sentence));assert(a.topic!.examples!.some(e=>e.text===sentence.replace('________',q.options[q.answer])));}
 }
}
const lc=createAnchors(topics,questions,'english','토익 LC','전체',0,'concept',42);assert.deepEqual([1,2,3,4].map(p=>lc.filter(a=>a.question!.part===p).length),[2,2,2,2]);
assert(buildQuizBank(topics,questions,'english','영단어').length>=1800);
const normalizeAnswer=(value:string)=>value.normalize('NFKC').toLowerCase().replace(/[\s\p{P}\p{S}]/gu,'');
const koreanBank=buildQuizBank(topics,questions,'korean','어휘');
for(const anchor of koreanBank){
 const q=materialize(anchor,topics,'typed',123,0);
 for(const accepted of q.accepted??[])assert(!normalizeAnswer(q.prompt).includes(normalizeAnswer(accepted)),`${q.id}: 허용 정답 노출 ${accepted}`);
}
console.log(JSON.stringify({passed:true,forms,checks:['unique learning items','recent three sets','due review priority','exact wrong-ID matching','same-field distractors','twenty items per logic difficulty','mode switches','full cloze reconstruction','LC 2 per part']}));

const firstLogic=createAnchors(topics,questions,'korean','논리학','전체',0,'concept',75);
const firstIds=new Set(firstLogic.map(learningItemId));
const recentResult:Result={id:'scenario-recent',subject:'korean',section:'논리학',date:'2026-12-04T00:00:00Z',score:20,total:20,wrongIds:[],answers:firstLogic.map(a=>({id:a.question!.id,topicId:a.question!.topicId,learningItemId:learningItemId(a),prompt:a.question!.prompt,correct:a.question!.options[a.question!.answer],given:a.question!.options[a.question!.answer],explanation:a.question!.explanation,ok:true}))};
const secondLogic=createAnchors(topics,questions,'korean','논리학','전체',0,'concept',76,undefined,{recentIds:recentQuestionIds({...emptyData,results:[recentResult]},'korean','논리학')});
assert(secondLogic.every(a=>!firstIds.has(learningItemId(a))),'최근 지문의 다른 문항도 우선순위를 낮춰야 합니다.');
