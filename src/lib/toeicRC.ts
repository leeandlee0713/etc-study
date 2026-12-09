import type {AppData} from '../types';
import type {RCSet} from '../data/english/toeicRC';
import {shuffle} from './utils';
import {dueReviews,recentQuestionIds,questionBaseId} from './learning';
export const RC_PARTS=['5','6','7-single','7-double','7-triple'] as const;
export const RC_LABELS:Record<string,string>={'5':'Part 5 · 단문 빈칸','6':'Part 6 · 장문 빈칸','7-single':'Part 7 · 단일 지문','7-double':'Part 7 · 이중 지문','7-triple':'Part 7 · 삼중 지문'};
export function selectRCUnits(bank:RCSet[],data:AppData,seed:number){const recent=new Set(recentQuestionIds(data,'english','토익 RC')),due=new Set(dueReviews(data,'english','토익 RC').flatMap(r=>[r.questionId,r.topicId]));const priority=(set:RCSet)=>set.questions.some(q=>due.has(q.id)||due.has(q.topicId??''))?-1:set.questions.some(q=>recent.has(q.id)||recent.has(q.topicId??''))?1:0;return RC_PARTS.flatMap((part,i)=>shuffle(bank.filter(s=>s.part===part),seed+i).sort((a,b)=>priority(a)-priority(b)).slice(0,2));}
export function evidenceRanges(text:string,evidence:string[]){const ranges:{start:number;end:number}[]=[];for(const quote of evidence){if(!quote)continue;let from=0,index=text.indexOf(quote,from);while(index!==-1){ranges.push({start:index,end:index+quote.length});from=index+quote.length;index=text.indexOf(quote,from);}}ranges.sort((a,b)=>a.start-b.start);const merged:{start:number;end:number}[]=[];for(const r of ranges){const last=merged.at(-1);if(last&&r.start<=last.end)last.end=Math.max(last.end,r.end);else merged.push({...r});}return merged;}

export function rcTagLabel(tag='detail'){
 const labels:Record<string,string>={synonym:'동의어',not:'NOT 문제',inference:'추론','sentence-insertion':'문장 삽입',detail:'세부 정보',purpose:'글의 목적',reason:'이유',procedure:'절차',opinion:'의견',exception:'예외 조건',method:'방법',sequence:'순서',audience:'대상 독자',effect:'결과',calculation:'수치 계산','cross-document':'지문 간 정보 연결',reference:'지시어',vocabulary:'문맥 어휘',collocation:'어휘 결합'};
 return labels[tag]??(/word-form|noun|adjective|adverb|verb-form/.test(tag)?'문법 · 품사와 형태':/preposition/.test(tag)?'문법 · 전치사':/pronoun|relative/.test(tag)?'문법 · 대명사·관계사':/passive|participle/.test(tag)?'문법 · 수동태·분사':/perfect|tense|time/.test(tag)?'문법 · 시제':/comparison|superlative/.test(tag)?'문법 · 비교':/agreement/.test(tag)?'문법 · 수일치':/gerund|infinitive/.test(tag)?'문법 · 준동사':/conjunction|clause|condition|parallel|transition|addition|contrast|concession/.test(tag)?'문법 · 문장 연결':'문법 · 문장 구조');
}
