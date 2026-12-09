import type {SubjectId} from './types';
export const SUBJECTS:{id:SubjectId;name:string;english:string;description:string;headline:string;sections:string[];color:string;bg:string;surface:string;soft:string;border:string}[] = [
 {id:'korean',name:'국어',english:'LANGUAGE & THOUGHT',description:'읽는 힘을 기르고, 생각의 결을 다듬는 시간.',headline:'생각을 읽고,\n나의 언어로.',sections:['기사·글 읽기','어휘','논리학'],color:'#315c46',bg:'#f2f4f1',surface:'#ffffff',soft:'#e4ece5',border:'#cfd9d0'},
 {id:'english',name:'영어',english:'ENGLISH & EXPRESSION',description:'단어에서 문장으로, 문장에서 더 넓은 세계로.',headline:'새로운 언어,\n더 넓어진 세계.',sections:['기사 읽기','영단어','영어문법','토익 LC','토익 RC','내 단어장'],color:'#315d80',bg:'#f1f5f8',surface:'#ffffff',soft:'#e0ebf3',border:'#cad9e4'},
 {id:'history',name:'역사',english:'HISTORY & CONTEXT',description:'시간의 흐름 속에서 오늘의 이유를 발견합니다.',headline:'지나온 시간에서,\n오늘을 이해하다.',sections:['기본연표','변곡점','대륙별 연표','특별 연표'],color:'#83523d',bg:'#f7f3f0',surface:'#ffffff',soft:'#eee2d9',border:'#dfcfc4'},
 {id:'philosophy',name:'철학',english:'PHILOSOPHY & QUESTIONS',description:'당연했던 것에 질문을 더하는 연습.',headline:'좋은 질문이,\n나를 넓힙니다.',sections:['시대별 철학사조','철학자','철학개념'],color:'#625486',bg:'#f5f3f8',surface:'#ffffff',soft:'#e9e2f1',border:'#d8cde3'},
 {id:'business',name:'경영경제',english:'BUSINESS & ECONOMICS',description:'선택과 조직, 시장을 읽는 나만의 관점.',headline:'선택의 이유를,\n구조의 눈으로.',sections:['기초상식','시대별 사조','핵심개념'],color:'#805c20',bg:'#f7f5ef',surface:'#ffffff',soft:'#eee7d5',border:'#ded3b7'},
 {id:'science',name:'과학',english:'SCIENCE & DISCOVERY',description:'현상을 관찰하고, 근거로 설명하는 즐거움.',headline:'작은 호기심에서,\n단단한 이해로.',sections:['기초상식','분야별 학습','트렌드 분야별 학습'],color:'#24676a',bg:'#eff6f5',surface:'#ffffff',soft:'#deeeeb',border:'#c5ddd9'},
 {id:'music',name:'음악',english:'MUSIC & LISTENING',description:'소리의 질서를 알고, 감상의 깊이를 더합니다.',headline:'들리는 것 너머,\n음악을 읽다.',sections:['시대별 사조','주요 인물','핵심개념'],color:'#824b60',bg:'#f8f2f5',surface:'#ffffff',soft:'#f0e1e8',border:'#e4cdd7'},
 {id:'art',name:'미술',english:'ART & PERSPECTIVE',description:'그림 한 장에서 시작하는 새로운 시선.',headline:'바라보는 순간,\n세계가 달라집니다.',sections:['시대별 사조','주요 인물','핵심개념'],color:'#895020',bg:'#f8f4ee',surface:'#ffffff',soft:'#f1e6d8',border:'#e4d3bd'},
 {id:'film',name:'영화',english:'CINEMA & STORIES',description:'장면과 장면 사이, 이야기의 언어를 배웁니다.',headline:'한 장면을 지나,\n이야기의 안으로.',sections:['시대별 사조','주요 인물','핵심개념'],color:'#505878',bg:'#f2f3f7',surface:'#ffffff',soft:'#e3e6f0',border:'#cdd2e1'},
 {id:'architecture',name:'건축',english:'SPACE & ARCHITECTURE',description:'공간에 담긴 생각과 삶의 방식을 만납니다.',headline:'공간을 이해하면,\n도시가 읽힙니다.',sections:['시대별 사조','주요 인물','핵심개념'],color:'#4f6251',bg:'#f2f5f1',surface:'#ffffff',soft:'#e4ebe0',border:'#cfd9c8'}
];
export const LEVELS=['전체 단계','기초','핵심','심화','응용'];
export const PAGE_SIZE=10;
export const THEME_KEYS=['--theme-bg','--theme-surface','--theme-accent','--theme-accent-soft','--theme-border'] as const;
export const ARTICLE_GROUPS = {'ko-A-cha':'국어 A · 차병직','ko-A-lee':'국어 A · 이동진','ko-B-sci':'국어 B · 과학·IT','ko-B-lit':'국어 B · 문학','en-iwf':'영어 · Inside World Football','en-skc':'영어 · SkillCorner','en-ath':'영어 · The Athletic'};
