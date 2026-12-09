import {originalScienceTopics,originalScienceQuestions} from './shared';
import {scienceBasicAdditions} from './basics';
import {scienceSportsAdditions} from './sports';
import {scienceFrontierAdditions} from './frontiers';
import {scienceAdditionalQuestions} from './questions';
import {withScienceFeedback} from './feedback';
import {scienceFinalQuestions} from './assessmentFinal';
export const scienceTopics=[...originalScienceTopics,...scienceBasicAdditions,...scienceSportsAdditions,...scienceFrontierAdditions];
export const scienceQuestions=[...withScienceFeedback([...originalScienceQuestions,...scienceAdditionalQuestions],scienceTopics),...scienceFinalQuestions(scienceTopics)];
export const scienceCoverage=[
 ...['물리','화학','생명','지구과학'].map(group=>({section:'기초상식',group,target:50})),
 ...['물리학','영양학','피지컬트레이닝'].map(group=>({section:'분야별 학습',group,target:50})),
 ...['AI','반도체','핵융합','양자역학'].map(group=>({section:'트렌드 분야별 학습',group,target:40})),
].map(row=>({...row,count:scienceTopics.filter(t=>t.section===row.section&&t.group===row.group).length,questionCount:scienceQuestions.filter(q=>q.section===row.section&&q.group===row.group).length}));
