import type {Topic, Question, SubjectId} from '../types';
import {shuffle,hash} from './utils';
import {questionBaseId} from './learning';
import {verbFormsFinal,hasVerbSenseFinal,type VerbFormsFinal} from '../data/english/verbFormsFinal';
import {researchClozeChoicesFinal} from '../data/english/clozeChoicesFinal';
import {josa} from './korean';
import {koreanDefinitionPrompts} from '../data/korean/quizPrompts';

export interface QuizAnchor { topic?: Topic; question?: Question; variant: number; learningId?:string }

export function quizModes(subject: SubjectId, section: string, kind: string) {
  if (subject === 'korean' && section === '어휘') return [{id:'typed', label:'뜻 → 단어 직접 입력'}];
  if (subject === 'korean' && section === '논리학') return [{id:'original', label:'논리 추론 · 5지선다'}];
  if (subject === 'english' && section === '영단어') return [{id:'meaning',label:'단어 → 의미'},{id:'term',label:'의미 → 단어'},{id:'cloze',label:'예문 빈칸'}];
  if (subject === 'english' && section === '영어문법' && kind === 'example') return [{id:'incorrect',label:'옳지 않은 문장'},{id:'correct',label:'옳은 문장'},{id:'form',label:'알맞은 형태'}];
  if (subject === 'english' && section === '토익 LC') return [{id:'original',label:'LC · Part 1–4'}];
  if (subject === 'history') return [{id:'year',label:'사건 → 연도'},{id:'term',label:'설명 → 사건'},{id:'meaning',label:'사건 → 설명'}];
  if (section.includes('사조')) return [{id:'era',label:'시대 → 사조'},{id:'meaning',label:'사조 → 설명'},{id:'mismatch',label:'틀린 연결 찾기'}];
  const person = section.includes('인물') || section === '철학자';
  return [{id:'term',label:person?'설명 → 인물':'설명 → 개념'},{id:'meaning',label:person?'인물 → 설명':'개념 → 설명'}];
}

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const canonical = (s: string) => s.normalize('NFKC').toLowerCase().replace(/\s/gu, '');
const baseId = (id: string) => id.split(':')[0];
const unique = (values: string[]) => [...new Map(values.filter(s=>s.trim()).map(s=>[canonical(s),s.trim()])).values()];

function choices(correct: string, primary: string[], fallback: string[], seed: number) {
  const distinct = (values: string[]) => unique(values).filter(s=>canonical(s)!==canonical(correct));
  const first = distinct(primary);
  const candidates = first.length >= 3 ? first : distinct([...first,...fallback]);
  if (!correct.trim() || candidates.length < 3) throw new Error('서로 다른 정답·오답 보기 네 개를 구성할 자료가 부족합니다.');
  const byLength=shuffle(candidates,seed).sort((a,b)=>Math.abs(Math.log((a.length+1)/(correct.length+1)))-Math.abs(Math.log((b.length+1)/(correct.length+1))));
  const distractors=shuffle(byLength.slice(0,Math.max(3,Math.min(8,byLength.length))),seed+1).slice(0,3);
  const options=[...distractors];options.splice(Math.abs(seed)%4,0,correct);
  return {options, answer:options.indexOf(correct)};
}

function validQuestion(q: Question, count: number) {
  return !!q.prompt.trim() && q.options.length === count && unique(q.options).length === count &&
    Number.isInteger(q.answer) && q.answer >= 0 && q.answer < count && !!q.explanation.trim();
}

const vocabCache = new WeakMap<Topic, {words: Set<string>; meanings: Set<string>}>();
const meaningStopWords = new Set(['하다','되다','하는','되는','있다','있는','없다','없는','것','것을','것이','대한','또는','그리고','에서','으로','위한','따른','대해','대하여','등','때','수','더','함께','서로','어떤','위해']);
function vocabProfile(t: Topic) {
  const cached = vocabCache.get(t);
  if (cached) return cached;
  const words = new Set([t.title,...(t.synonyms??[])].flatMap(s=>s.split(/[,;/]/)).map(canonical).filter(Boolean));
  const meanings = new Set<string>();
  for (const raw of t.summary.split(/[^\p{L}\p{N}]+/u)) {
    if (!raw || meaningStopWords.has(raw)) continue;
    meanings.add(raw);
    const stem = raw.replace(/(?:하다|되다|시키다|적인|적으로|이라는|하는|되는|하기|으로|에서|에게|의|을|를|은|는|이|가)$/u,'');
    if (stem.length >= 2 && !meaningStopWords.has(stem)) meanings.add(stem);
  }
  const profile = {words, meanings};
  vocabCache.set(t, profile);
  return profile;
}
function overlappingVocabulary(a: Topic, b: Topic) {
  const x=vocabProfile(a), y=vocabProfile(b);
  return [...x.words].some(w=>y.words.has(w)) || [...x.meanings].some(w=>y.meanings.has(w));
}

const peerIndexes=new WeakMap<Topic[],Map<string,Topic[]>>();
const peerCaches=new WeakMap<Topic[],WeakMap<Topic,Topic[]>>();
const peerKey=(t:Topic)=>[t.subject,t.section,t.group,t.level,t.era??'',t.fineField??''].join('\u001f');
function peers(t:Topic,all:Topic[]){
 let index=peerIndexes.get(all);if(!index){index=new Map();for(const item of all){const key=peerKey(item);const bucket=index.get(key)??[];bucket.push(item);index.set(key,bucket);}peerIndexes.set(all,index);}
 let cache=peerCaches.get(all);if(!cache){cache=new WeakMap();peerCaches.set(all,cache);}const saved=cache.get(t);if(saved)return saved;
 const vocabulary=t.kind==='word'||t.section==='영단어'||t.section==='어휘';
 const result=(index.get(peerKey(t))??[]).filter(o=>o.id!==t.id&&canonical(o.title)!==canonical(t.title)&&(!vocabulary||!overlappingVocabulary(t,o)));
 cache.set(t,result);return result;
}
const irregularForms: Record<string,string[]> = {
  be:['am','is','are','was','were','been','being'],begin:['began','begun'],blow:['blew','blown'],break:['broke','broken'],
  bring:['brought'],build:['built'],buy:['bought'],choose:['chose','chosen'],come:['came'],do:['does','did','done'],
  draw:['drew','drawn'],drink:['drank','drunk'],drive:['drove','driven'],eat:['ate','eaten'],fall:['fell','fallen'],
  feel:['felt'],find:['found'],fly:['flew','flown'],forget:['forgot','forgotten'],get:['got','gotten'],give:['gave','given'],
  go:['goes','went','gone'],grow:['grew','grown'],have:['has','had'],hear:['heard'],hold:['held'],keep:['kept'],
  know:['knew','known'],lead:['led'],leave:['left'],lose:['lost'],make:['made'],meet:['met'],pay:['paid'],
  read:['read'],ride:['rode','ridden'],rise:['rose','risen'],run:['ran','running'],say:['said'],see:['saw','seen'],
  sell:['sold'],send:['sent'],set:['setting'],sit:['sat','sitting'],sleep:['slept'],speak:['spoke','spoken'],
  spend:['spent'],stand:['stood'],swim:['swam','swum','swimming'],take:['took','taken'],teach:['taught'],
  tell:['told'],think:['thought'],throw:['threw','thrown'],understand:['understood'],wear:['wore','worn'],
  win:['won','winning'],write:['wrote','written'],submit:['submitted','submitting'],child:['children'],person:['people'],man:['men'],woman:['women'],
};
function inflections(title: string) {
  const [first,...rest]=title.toLowerCase().split(' '), suffix=rest.length?' '+rest.join(' '):'';
  const regular = [first+'s',first+'es',first.endsWith('e')?first+'d':first+'ed',first.endsWith('e')?first.slice(0,-1)+'ing':first+'ing'];
  if (/[^aeiou]y$/.test(first)) regular.push(first.slice(0,-1)+'ies',first.slice(0,-1)+'ied');
  return unique([...(irregularForms[first]??[]),...Object.values(verbFormsFinal[first]??{}),...regular].map(w=>w+suffix));
}
interface ClozeExample {text:string;translation?:string;answer:string}
const clozeCache=new WeakMap<Topic,ClozeExample[]>();
function clozeExamples(t: Topic): ClozeExample[] {
  const cached=clozeCache.get(t);
  if (cached) return cached;
  const exact: ClozeExample[]=[], inflected: ClozeExample[]=[];
  for (const example of t.examples??[]) {
    const whole = (form:string) => new RegExp(`(?<![A-Za-z0-9_])${escapeRegex(form)}(?![A-Za-z0-9_])`,'i');
    let match = example.text.match(whole(t.title));
    let target = exact;
    if (!match) {
      target=inflected;
      for (const form of inflections(t.title)) { match=example.text.match(whole(form)); if(match) break; }
    }
    if (!match && t.title.includes(' ')) {
      // Preserve the entire attested phrase when a pronoun or a negation separates it.
      // "let you down" is one answer, never a damaged "___ you down" stem.
      const [first,...rest]=t.title.split(' ');
      for (const form of unique([first,...inflections(first)])) {
        const pattern=`(?<![A-Za-z0-9_])${escapeRegex(form)}(?:\\s+[A-Za-z]+){1,3}?\\s+${escapeRegex(rest.join(' '))}(?![A-Za-z0-9_])`;
        match=example.text.match(new RegExp(pattern,'i'));
        if (match) break;
      }
    }
    if (!match || match.index===undefined) continue;
    const answer=match[0];
    const text=example.text.slice(0,match.index)+'________'+example.text.slice(match.index+answer.length);
    if(whole(t.title).test(text)||whole(answer).test(text))continue;
    const item={text,translation:example.translation,answer};
    if (![...exact,...inflected].some(e=>e.text===text)) target.push(item);
  }
  const result=[...exact,...inflected];
  clozeCache.set(t,result);
  return result;
}

const clueCache=new WeakMap<Topic,string[]>();
function clueDetails(t: Topic) {
  const cached=clueCache.get(t);
  if (cached) return cached;
  const label=t.kind==='person'?'이 인물':t.kind==='movement'?'이 사조':t.subject==='history'?'이 사건':'이 개념';
  const clean=(text:string)=>text.replace(new RegExp(`^${escapeRegex(t.title)}\\s*[:：—-]\\s*`,'i'),'').replace(new RegExp(escapeRegex(t.title),'g'),label).trim();
  const result=unique([t.summary,...t.explanation,...(t.coreDetails??[]),...(t.biographyDetails??[]),...(t.application?[t.application]:[]),...(t.examples??[]).map(e=>e.translation?`${e.text}\n${e.translation}`:e.text)].map(clean));
  clueCache.set(t,result);
  return result;
}
function conceptClue(t: Topic, variant: number) {
  const details=clueDetails(t);
  return details[variant]??'';
}

type VerbForm=keyof VerbFormsFinal|'base';
function clozeVerbForm(topic:Topic,answer:string,sentence:string):VerbForm|undefined{
 if(!hasVerbSenseFinal(topic))return;
 const base=topic.title.toLowerCase(),forms=verbFormsFinal[base],value=answer.toLowerCase();
 if(!forms)return;
 const before=sentence.split('________')[0].trim();
 // Mixed-sense cards such as order and park may use a noun after a determiner.
 if(/\b(?:a|an|the|this|that|these|those|my|your|our|his|her|its|their|some)\s*$/i.test(before))return;
 const auxiliary=/\b(?:have|has|had|having|be|been|being|am|is|are|was|were|get|gets|got)(?:\s+[a-z]+){0,2}$/i.test(before);
 if(value===forms.participle&&(auxiliary||value!==forms.past))return 'participle';
 if(value===forms.past&&value!==base)return 'past';
 if(value===forms.ing)return 'ing';
 if(value===forms.third)return 'third';
 if(value===base)return 'base';
 return;
}
const matchAnswerCase=(answer:string,value:string)=>/^[A-Z]/.test(answer)?value.charAt(0).toUpperCase()+value.slice(1):value;
function clozeChoiceBase(topic:Topic,answer:string,candidate:Topic,sentence=''){
 const form=clozeVerbForm(topic,answer,sentence),word=candidate.title;
 if(form){
  if(!hasVerbSenseFinal(candidate))return '';
  const forms=verbFormsFinal[word.toLowerCase()];
  return forms?(form==='base'?word:forms[form]):'';
 }
 const base=topic.title;
 if(/\s/.test(base)||/\s/.test(word)||answer.toLowerCase()===base.toLowerCase())return word;
 const b=base.toLowerCase(),a=answer.toLowerCase();
 const plural=(value:string)=>/[^aeiou]y$/i.test(value)?value.slice(0,-1)+'ies':/(s|x|z|ch|sh)$/i.test(value)?value+'es':value+'s';
 if(a===b+'s'||a===b+'es'||b.endsWith('y')&&a===b.slice(0,-1)+'ies')return plural(word);
 return word;
}
function clozeChoiceForm(topic:Topic,answer:string,candidate:Topic,sentence=''){
 return matchAnswerCase(answer,clozeChoiceBase(topic,answer,candidate,sentence));
}
function researchClozeChoices(topic:Topic,answer:string,sentence:string){
 const form=clozeVerbForm(topic,answer,sentence);
 if(!form)return [];
 return (researchClozeChoicesFinal[topic.id]??[]).map(item=>({...item,value:matchAnswerCase(answer,form==='base'?item.title:verbFormsFinal[item.title][form])}));
}
function materializeAuthored(question: Question, mode: string,seed=0,index=0) {
  const variation=question.modes?.[mode];
  if (question.modes && !variation) throw new Error('이 문제에는 선택한 방식의 문항이 없습니다.');
  const q={...question,...variation,id:`${question.id}:${mode}`};
  const count=q.subject==='korean'&&q.section==='논리학'?5:q.section==='토익 LC'&&q.part===2?3:4;
  if (!validQuestion(q,count)) throw new Error('문제의 보기 또는 정답 데이터가 올바르지 않습니다.');
  if(q.section==='토익 LC')return q;
  const correct=q.options[q.answer],reason=q.optionExplanations?.[q.answer],other=shuffle(q.options.map((text,i)=>({text,reason:q.optionExplanations?.[i]})).filter((_,i)=>i!==q.answer),seed+index);
  const answer=Math.abs(seed+index)%count;other.splice(answer,0,{text:correct,reason});
  return {...q,answer,options:other.map(o=>o.text),optionExplanations:q.optionExplanations?other.map(o=>o.reason??''):undefined};
}

/** Each anchor keeps its topic when the user changes the question direction. */
export function materialize(anchor: QuizAnchor, all: Topic[], mode: string, seed: number, index: number): Question {
  if (anchor.question) return materializeAuthored(anchor.question,mode,seed,index);
  const t=anchor.topic;
  if (!t) throw new Error('학습 주제가 없습니다.');
  const variant=anchor.variant;
  const vocabulary=t.kind==='word'||t.section==='영단어'||t.section==='어휘';
  const near=peers(t,all);
  const other:Topic[]=[];
  const clue=conceptClue(t,variant);
  let explanation=`정답 근거: ${clue||t.summary} 따라서 이 문항은 ${t.title}에 해당합니다.`;
  let prompt='', correct='', primary:string[]=[], fallback:string[]=[];
  let accepted:string[]|undefined;
  const titleChoices=()=>{primary=near.map(o=>o.title);fallback=other.map(o=>o.title);};
  const detailChoices=()=>{primary=near.map(o=>conceptClue(o,variant)).filter(Boolean);fallback=other.map(o=>conceptClue(o,variant)).filter(Boolean);};

  if (mode==='typed') {
    const hint=variant===0?(koreanDefinitionPrompts[t.id]??t.summary).replaceAll(t.title,'이 표현'):(t.examples?.[variant-1]?.text?.replaceAll(t.title,'________')??'');
    if (!hint||(variant>0&&!hint.includes('________'))) throw new Error('추가 주관식 문제의 단서가 부족합니다.');
    prompt=variant===0?`다음 뜻에 알맞은 어휘·표현을 입력하세요.\n\n${hint}`:`다음 문장의 빈칸에 알맞은 어휘·표현을 입력하세요.\n\n${hint}`;
    correct=t.title;accepted=unique([t.title,...(t.accepted??t.quiz?.accepted??t.synonyms??[])]);
  } else if (mode==='cloze') {
    const ex=clozeExamples(t)[variant];
    if (!ex) throw new Error('단어 전체를 빈칸으로 만들 수 있는 예문이 부족합니다.');
    prompt=`문맥에 알맞은 단어·숙어를 고르세요.\n\n${ex.text}${ex.translation?`\n${ex.translation}`:''}`;
    correct=ex.answer;primary=[...near.map(o=>clozeChoiceForm(t,ex.answer,o,ex.text)),...researchClozeChoices(t,ex.answer,ex.text).map(o=>o.value)];fallback=[];
  } else if (mode==='year') {
    if (!t.year || (variant>0&&!clue)) throw new Error('연도 문제의 근거가 부족합니다.');
    const yearClue=clue.replaceAll(t.year,'________');
    prompt=variant===0?`「${t.title}」에 해당하는 연도·시기는?`:`「${t.title}」의 다음 배경과 연결되는 연도·시기는?\n\n${yearClue}`;
    correct=t.year;primary=near.map(o=>o.year??'');fallback=other.map(o=>o.year??'');
  } else if (mode==='era') {
    if (!clue) throw new Error('사조 문제의 단서가 부족합니다.');
    prompt=`${t.era||t.group}에 해당하며 다음 특징을 보이는 사조는?\n\n${clue}`;
    correct=t.title;titleChoices();
  } else if (mode==='mismatch') {
    const alternatives=shuffle(near.filter(o=>canonical(o.summary)!==canonical(t.summary)&&!!conceptClue(o,variant)),seed+index+variant*101);
    if (alternatives.length<3) throw new Error('사조 연결 문제를 구성할 자료가 부족합니다.');
    const selected=alternatives.slice(0,3);
    correct=`${t.title} — ${conceptClue(selected[0],variant)}`;
    primary=selected.map(o=>`${o.title} — ${conceptClue(o,variant)}`);
    prompt='사조와 학습 내용의 연결이 옳지 않은 것은?';
    explanation=`${t.title}의 설명은 ${conceptClue(t,variant)}입니다. 틀리게 연결된 설명은 ${selected[0].title}에 해당합니다: ${conceptClue(selected[0],variant)}`;
  } else if (mode==='meaning') {
    if (vocabulary) {
      const ex=t.examples?.[variant-1];
      if (variant>0&&!ex) throw new Error('뜻을 묻는 문맥 예문이 부족합니다.');
      prompt=variant===0?`「${t.title}」의 뜻으로 알맞은 것은?`:`다음 예문에서 「${t.title}」의 뜻으로 알맞은 것은?\n\n${ex!.text}`;
      correct=t.summary;primary=near.map(o=>o.summary);fallback=other.map(o=>o.summary);
    } else {
      if (!clue) throw new Error('설명 문제의 단서가 부족합니다.');
      const focus=['핵심 뜻','보충 설명','학습 내용','관련 사례'];
      prompt=`「${t.title}」에 관한 ${focus[variant]??'설명'}으로 알맞은 것은?`;
      correct=clue;detailChoices();
    }
  } else if (mode==='term') {
    if (vocabulary) {
      const translated=t.examples?.[variant-1]?.translation;
      if (variant>0&&!translated) throw new Error('의미를 묻는 문맥 번역이 부족합니다.');
      prompt=`다음 뜻에 해당하는 영어 단어·숙어는?\n\n${t.summary}${variant>0?`\n\n사용 문맥: ${translated}`:''}`;
    } else {
      if (!clue) throw new Error('개념 문제의 단서가 부족합니다.');
      prompt=`다음 학습 내용에 해당하는 ${t.kind==='person'?'인물':t.subject==='history'?'사건':'개념·표현'}은?\n\n${clue}`;
    }
    correct=t.title;titleChoices();
  } else throw new Error('지원하지 않는 문제 방식입니다.');

  const options=accepted?{options:[correct],answer:0}:choices(correct,primary,fallback,seed+index*41);
  const optionExplanations=options.options.map((value,i)=>{
   if(i===options.answer)return mode==='mismatch'?explanation:`정답 근거: ${t.title}. ${vocabulary?t.summary:clue}`;
   const reviewed=mode==='cloze'?researchClozeChoices(t,correct,clozeExamples(t)[variant]?.text??'').find(o=>o.value===value):undefined;
   if(reviewed)return `${reviewed.title}: ${reviewed.reason}`;
   const related=near.find(o=>value===o.title||mode==='cloze'&&value===clozeChoiceForm(t,correct,o,clozeExamples(t)[variant]?.text)||value===o.year||value===o.summary||value===conceptClue(o,variant)||value.startsWith(o.title+' — '));
   if(mode==='mismatch')return `올바른 연결이므로 오답입니다. ${related?.title??''}: ${related?conceptClue(related,variant):value}`;
   if(mode==='year'&&related)return `${josa(value,'은/는')} ${related.title}의 시기입니다. 이 문항이 묻는 ${t.title}의 시기는 ${t.year}입니다.`;
   return related?`${related.title}: ${vocabulary?related.summary:conceptClue(related,variant)} 이 문항의 단서는 ${t.title}의 ${vocabulary?t.summary:clue}에 해당합니다.`:`제시된 조건과 맞지 않습니다. 이 문항의 정답 근거: ${vocabulary?t.summary:clue}`;
  });
  return {id:`${t.id}:${mode}:${variant}`,subject:t.subject,section:t.section,group:t.group,level:t.level,prompt,...options,accepted,explanation,optionExplanations,topicId:t.id,image:t.image};
}

function fingerprint(q: Question, mode: string) {
  // Matching/grammar options and listening transcripts carry the actual task,
  // even when two questions share the same short instruction.
  return canonical(q.prompt)+(mode==='mismatch'||q.modes||q.part?'|'+q.options.map(canonical).sort().join('|')+'|'+canonical(q.transcript??''):'');
}

export interface SelectionHistory {recentIds?:string[];dueIds?:string[];difficulty?:string}
const bankCache=new WeakMap<Topic[],WeakMap<Question[],Map<string,QuizAnchor[]>>>();
export function learningItemId(anchor:QuizAnchor){const topic=anchor.topic;return anchor.question?.scenarioId??anchor.learningId??topic?.tags?.find(t=>t.startsWith('history-event-'))??topic?.id??anchor.question?.topicId??anchor.question?.id??'';}
function availableTopicModes(t:Topic,all:Topic[],modes:string[],variant:number){
 const vocabulary=t.kind==='word'||t.section==='영단어'||t.section==='어휘';
 const clue=conceptClue(t,variant),near=modes[0]==='typed'?[]:peers(t,all);
 const enough=(correct:string,read:(o:Topic)=>string)=>{if(!correct)return false;const values=new Set<string>();const target=canonical(correct);for(const o of near){const value=canonical(read(o));if(value&&value!==target)values.add(value);if(values.size>=3)return true;}return false;};
 for(const mode of modes){
  if(mode==='typed'){const text=variant===0?(koreanDefinitionPrompts[t.id]??t.summary):t.examples?.[variant-1]?.text;if(!text||(variant>0&&!text.includes(t.title)))return false;}
  else if(mode==='cloze'){const ex=clozeExamples(t)[variant];if(!ex)return false;const options=unique([...near.map(o=>clozeChoiceForm(t,ex.answer,o,ex.text)),...researchClozeChoices(t,ex.answer,ex.text).map(o=>o.value)]).filter(o=>canonical(o)!==canonical(ex.answer));if(options.length<3)return false;}
  else if(mode==='year'){if(!t.year||(variant>0&&!clue)||!enough(t.year,o=>o.year??''))return false;}
  else if(mode==='mismatch'){if(near.filter(o=>canonical(o.summary)!==canonical(t.summary)&&!!conceptClue(o,variant)).length<3)return false;}
  else if(mode==='meaning'){if(vocabulary){if(variant>0&&!t.examples?.[variant-1]||!enough(t.summary,o=>o.summary))return false;}else if(!clue||!enough(clue,o=>conceptClue(o,variant)))return false;}
  else if(mode==='term'||mode==='era'){if(vocabulary&&variant>0&&!t.examples?.[variant-1]?.translation)return false;if(!vocabulary&&(!clue||near.some(o=>clueDetails(o).some(detail=>canonical(detail)===canonical(clue)))))return false;if(!enough(t.title,o=>o.title))return false;}
  else return false;
 }
 return true;
}
export function buildQuizBank(topics:Topic[],questions:Question[],subject:SubjectId,section:string,group='전체',level=0,kind='concept'):QuizAnchor[]{
 let questionCache=bankCache.get(topics);if(!questionCache){questionCache=new WeakMap();bankCache.set(topics,questionCache);}let cache=questionCache.get(questions);if(!cache){cache=new Map();questionCache.set(questions,cache);}const key=[subject,section,group,level,kind].join('|');if(cache.has(key))return cache.get(key)!;
 if(group!=='전체'||level){const filtered=buildQuizBank(topics,questions,subject,section,'전체',0,kind).filter(a=>{const x=a.topic??a.question!;return (group==='전체'||x.group===group)&&(!level||x.level===level);});cache.set(key,filtered);return filtered;}
 const matches=(x:Topic|Question)=>x.subject===subject&&x.section===section;
 const modes=quizModes(subject,section,kind).map(m=>m.id),result:QuizAnchor[]=[],seen=new Set<string>();
 const addAuthored=(question:Question)=>{try{const forms=modes.map(mode=>materializeAuthored(question,mode,7,0));const key=forms.map((q,i)=>fingerprint(q,modes[i])).join('|');if(!seen.has(key)){seen.add(key);const target=topics.find(t=>t.id===question.topicId);result.push({question,variant:0,learningId:target?.tags?.find(t=>t.startsWith('history-event-'))});}}catch{}};
 const authored=questions.filter(matches).filter(q=>section==='영어문법'?(kind==='example'?(q.quizKind==='example'||q.modes?.form):q.quizKind==='concept'):true);
 if((subject==='korean'&&section==='논리학')||section==='토익 LC'||(section==='영어문법'&&kind==='example'))authored.forEach(addAuthored);
 else {
  authored.filter(q=>!q.modes||modes.every(m=>q.modes?.[m])).forEach(addAuthored);
  for(const topic of topics.filter(matches)){
   const max=topic.kind==='word'?Math.max(2,Math.min(3,topic.examples?.length??0)):Math.min(topic.kind==='person'?10:6,clueDetails(topic).length);
   const topicSeen=new Set<string>();
   for(let variant=0;variant<max;variant++){
    if(!availableTopicModes(topic,topics,modes,variant))continue;
    const identity=topic.kind==='word'?(modes[0]==='typed'?(variant===0?(koreanDefinitionPrompts[topic.id]??topic.summary):topic.examples?.[variant-1]?.text):clozeExamples(topic)[variant]?.text):conceptClue(topic,variant);
    if(!identity||topicSeen.has(identity))continue;topicSeen.add(identity);result.push({topic,variant});
   }
  }
 }
 cache.set(key,result);return result;
}
export function createAnchors(topics: Topic[], questions: Question[], subject: SubjectId, section: string, group: string, level: number, kind: string, seed: number, wrongOnly?: string[],history:SelectionHistory={}): QuizAnchor[] {
 const wrong=wrongOnly?new Set(wrongOnly.map(questionBaseId)):undefined,recent=new Set(history.recentIds?.map(questionBaseId)),due=new Set(history.dueIds?.map(questionBaseId));
 const id=(a:QuizAnchor)=>a.question?.id??a.topic?.id??'';
 let pool=buildQuizBank(topics,questions,subject,section,group,level,kind).filter(a=>(!wrong||wrong.has(id(a))||wrong.has(learningItemId(a)))&&(!history.difficulty||history.difficulty==='전체'||a.question?.logicDifficulty===history.difficulty));
 const priority=(a:QuizAnchor)=>due.has(id(a))||due.has(learningItemId(a))?-1:recent.has(id(a))||recent.has(learningItemId(a))?1:0;
 pool=shuffle(pool,seed).sort((a,b)=>priority(a)-priority(b));
 const selected:QuizAnchor[]=[],used=new Set<string>();
 const add=(a:QuizAnchor)=>{const key=learningItemId(a);if(!used.has(key)){selected.push(a);used.add(key);}};
 if(section==='토익 LC'){for(const part of [1,2,3,4]){let count=0;for(const a of pool.filter(a=>a.question?.part===part)){const before=selected.length;add(a);if(selected.length>before)count++;if(count===2)break;}}}
 else for(const a of pool){add(a);if(selected.length===20)break;}
 return selected;
}
