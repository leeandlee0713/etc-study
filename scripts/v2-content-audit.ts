import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {topics,questions} from '../src/data';
import {SUBJECTS} from '../src/tokens';
import {buildQuizBank,createAnchors,learningItemId,materialize,quizModes} from '../src/lib/quiz';
import {toeicRCBank} from '../src/data/english/toeicRC';
import {toeicLCQuestions} from '../src/data/english/toeicLC';
import {selectRCUnits,evidenceRanges} from '../src/lib/toeicRC';
import {assessedTopicIds} from '../src/lib/learning';
import type {Question} from '../src/types';
import {emptyData} from '../src/lib/store';
import type {SubjectId} from '../src/types';
const rows:{subject:string;section:string;group:string;actual:number;target:number;status:string}[]=[];
function count(subject:SubjectId,section:string,group:string,target:number,kind?:string){const actual=topics.filter(t=>t.subject===subject&&t.section===section&&(!group||t.group===group)&&(!kind||t.kind===kind)).length;rows.push({subject:SUBJECTS.find(s=>s.id===subject)!.name,section,group,actual,target,status:actual>=target?'충족':'미달'});}
for(const[g,n]of[['기본',300],['문학 표현',200],['고급 유의어 묶음',150],['관용 표현·숙어',200]]as const)count('korean','어휘',g,n);
count('korean','논리학','',80);
for(const[g,n]of[['기본단어',500],['토익단어',500],['전문단어',500],['숙어',300]]as const)count('english','영단어',g,n);
count('english','영어문법','',60);
for(const g of [...new Set(topics.filter(t=>t.subject==='history'&&t.section==='특별 연표').map(t=>t.group))])count('history','특별 연표',g,g==='한국'?120:60);
for(const[s,n]of[['시대별 철학사조',50],['철학자',80],['철학개념',150]]as const)count('philosophy',s,'',n);
for(const[s,n]of[['기초상식',60],['시대별 사조',50],['핵심개념',200]]as const)count('business',s,'',n);
for(const[g,n,s]of[['물리',50,'기초상식'],['화학',50,'기초상식'],['생명',50,'기초상식'],['지구과학',50,'기초상식'],['물리학',50,'분야별 학습'],['영양학',50,'분야별 학습'],['피지컬트레이닝',50,'분야별 학습'],['AI',40,'트렌드 분야별 학습'],['반도체',40,'트렌드 분야별 학습'],['핵융합',40,'트렌드 분야별 학습'],['양자역학',40,'트렌드 분야별 학습']]as const)count('science',s,g,n);
for(const subject of ['music','art','film','architecture']as const)for(const[s,n]of[['시대별 사조',40],['주요 인물',80],['핵심개념',120]]as const)count(subject,s,'',n);
const issues:string[]=[];
assert.equal(new Set(topics.map(t=>t.id)).size,topics.length,'학습 ID 중복');assert.equal(new Set(questions.map(t=>t.id)).size,questions.length,'문항 ID 중복');
for(const t of topics){if(!t.title||!t.summary||!t.explanation.length)issues.push('학습 내용 누락 '+t.id);if(t.subject==='english'&&t.kind==='word'&&(t.examples?.length??0)<2)issues.push('어휘 예문 부족 '+t.id);if(t.kind==='grammar'&&(t.examples?.length??0)<10)issues.push('문법 예문 부족 '+t.id);if(t.kind==='timeline'&&!t.evidenceType)issues.push('사료 유형 없음 '+t.id);if(['science','business'].includes(t.subject)&&!t.application)issues.push('적용 사례 없음 '+t.id);if(['music','art','film','architecture'].includes(t.subject)&&t.kind==='person'&&((t.coreDetails?.length??0)<4||(t.biographyDetails?.length??0)<4))issues.push('인물 상세 부족 '+t.id);}
const bankRows:{subject:string;section:string;group:string;kind:string;bank:number;set:number;target:number;status:string}[]=[];
const assessed=new Set<string>();
let sampled=0;const answerPositions:Record<string,number[]>={};
for(const subject of SUBJECTS){for(const section of subject.sections.filter(s=>!s.includes('읽기')&&s!=='내 단어장'&&s!=='토익 RC')){
 const groups=['전체',...new Set(topics.filter(t=>t.subject===subject.id&&t.section===section).map(t=>t.group))];
 for(const kind of section==='영어문법'?['concept','example']:['concept'])for(const group of groups){
  const bank=buildQuizBank(topics,questions,subject.id,section,group,0,kind),set=createAnchors(topics,questions,subject.id,section,group,0,kind,12345);
  bankRows.push({subject:subject.name,section,group,kind,bank:bank.length,set:set.length,target:section==='토익 LC'?(group==='전체'?160:40):100,status:bank.length>=(section==='토익 LC'?(group==='전체'?160:40):100)?'충족':'미달'});
  assert.equal(new Set(set.map(learningItemId)).size,set.length,'세트 내 학습항목 중복');
  if(group!=='전체')continue;
  for(const anchor of bank){const q=anchor.question??{id:anchor.topic!.id,topicId:anchor.topic!.id,subject:subject.id,section} as Question;for(const id of assessedTopicIds(q,topics))assessed.add(id);}
  for(const mode of quizModes(subject.id,section,kind))for(const [i,a]of set.entries()){
   const q=materialize(a,topics,mode.id,12345,i),count=q.accepted?1:section==='논리학'?5:section==='토익 LC'&&q.part===2?3:4;
   assert.equal(q.options.length,count,q.id+' 보기 수');assert(q.answer>=0&&q.answer<count);assert.equal(new Set(q.options).size,q.options.length,q.id+' 보기 중복');
   if(!q.accepted&&(q.optionExplanations?.length??0)!==q.options.length)issues.push('선지별 해설 누락 '+q.id);
   if(['term','era','original'].includes(mode.id)&&q.options[q.answer].length>3&&q.prompt.includes(q.options[q.answer]))issues.push('정답 노출 의심 '+q.id);
   (answerPositions[`${subject.id}|${count}`]??=Array(count).fill(0))[q.answer]++;sampled++;
  }
 }
}}
const lc=Object.fromEntries([1,2,3,4].map(p=>[p,toeicLCQuestions.filter(q=>q.part===p).length]));
const logicByDifficulty=['기초','PSAT형','LEET형'].map(difficulty=>{
 const selected=questions.filter(q=>q.subject==='korean'&&q.section==='논리학'&&q.logicDifficulty===difficulty);
 return {difficulty,questions:selected.length,target:100,status:selected.length>=100?'충족':'미달',independentItems:new Set(selected.map(q=>q.scenarioId??q.topicId??q.id)).size};
});
const rc=Object.fromEntries(['5','6','7-single','7-double','7-triple'].map(p=>[p,{units:toeicRCBank.filter(s=>s.part===p).length,questions:toeicRCBank.filter(s=>s.part===p).reduce((n,s)=>n+s.questions.length,0)}]));
for(const unit of toeicRCBank)for(const q of unit.questions){assert.equal(q.options.length,4);assert.equal(q.optionExplanations?.length,4);for(const e of q.evidence??[]){assert(unit.passages.some(p=>p.id===e.passageId&&p.text.includes(e.text)),q.id+' 근거 문장 불일치');}}
const selected=selectRCUnits(toeicRCBank,emptyData,234);assert.equal(selected.length,10);assert(selected.filter(s=>s.part==='6').every(s=>s.questions.length===4));
assert.deepEqual(evidenceRanges('ABC DEF ABC',['ABC','BC']),[{start:0,end:3},{start:8,end:11}]);
const originalIds=new Set((await import('../src/data/humanities')).humanitiesTopics.map(t=>t.id).concat((await import('../src/data/arts')).artsTopics.map(t=>t.id),(await import('../src/data/scienceBusiness')).scienceBusinessTopics.map(t=>t.id),(await import('../src/data/english')).englishTopics.map(t=>t.id)));
const missingLegacy=[...originalIds].filter(id=>!topics.some(t=>t.id===id));
const report={generatedAt:new Date().toISOString(),totals:{topics:topics.length,authoredQuestions:questions.length,assessableTopics:topics.filter(t=>assessed.has(t.id)).length,unassessableTopics:topics.filter(t=>!assessed.has(t.id)).map(t=>t.id),validBankAnchors:bankRows.filter(r=>r.group==='전체').reduce((n,r)=>n+r.bank,0),testedForms:sampled},curriculum:rows,banks:bankRows,logicByDifficulty,toeicLC:lc,toeicRC:rc,issues:[...new Set(issues)],missingLegacy,answerPositions};
writeFileSync('qa/v2-audit.json',JSON.stringify(report,null,2));
const table=(head:string[],data:(string|number)[][])=>'| '+head.join(' | ')+' |\n| '+head.map(()=> '---').join(' | ')+' |\n'+data.map(row=>'| '+row.join(' | ')+' |').join('\n');
writeFileSync('qa/V2-COUNTS.md','# ETC STUDY 2차 수록 현황\n\n'+table(['과목','분류','하위 분류','실제','목표','결과'],rows.map(r=>[r.subject,r.section,r.group||'전체',r.actual,r.target,r.status]))+'\n\n## 출제 가능한 문제은행\n\n'+table(['과목','분류','하위 분류','유형','문제은행','한 세트','최소 목표','결과'],bankRows.map(r=>[r.subject,r.section,r.group,r.kind,r.bank,r.set,r.target,r.status]))+'\n\n문제은행은 실제 문항과 학습 사실에서 생성하여 보기·해설 검사를 통과한 문항 묶음을 합산합니다. 동일 주제는 한 세트에 한 번만 선택합니다. 학습 방식 전환에 따른 선지 순서 변경을 추가 문항으로 세지 않습니다.\n\n검토 항목: '+report.issues.length+' / 이전 ID 누락: '+missingLegacy.length+'\n');
console.log(JSON.stringify({totals:report.totals,shortfalls:rows.filter(r=>r.status==='미달'),bankShortfalls:bankRows.filter(r=>r.group==='전체'&&r.status==='미달'),issues:report.issues.slice(0,30),issueCount:report.issues.length,missingLegacy,lc,rc},null,2));
