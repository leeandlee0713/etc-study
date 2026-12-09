import {originalBusinessTopics,originalBusinessQuestions} from './shared';
import {businessHistoryAdditions} from './history';
import {businessMovementAdditions} from './movements';
import {businessConceptAdditions} from './concepts';
import {businessAdditionalQuestions} from './questions';
import {withBusinessFeedback} from './feedback';
import {businessActualCases} from './actualCases';
import {businessActualCasesExtra} from './actualCasesExtra';
import {businessFinalQuestions} from './assessmentFinal';
import {businessBankExpansionQuestions} from './bankExpansionFinal';
export const businessTopics=[...originalBusinessTopics,...businessHistoryAdditions,...businessMovementAdditions,...businessConceptAdditions].map(topic=>{
 const actual=businessActualCasesExtra[topic.id]??businessActualCases[topic.id];
 if(!actual)return topic;
 return {...topic,application:actual.application,applicationKind:actual.applicationKind,
  sources:[actual.source,...topic.sources.filter(source=>source.url!==actual.source.url)],
  practice:undefined};
});
export const businessQuestions=[...withBusinessFeedback([...originalBusinessQuestions,...businessAdditionalQuestions],businessTopics),...businessFinalQuestions(businessTopics),...businessBankExpansionQuestions(businessTopics)];
export const businessCoverage=[
 {section:'기초상식',target:60},
 {section:'시대별 사조',target:50},
 {section:'핵심개념',target:200}
].map(row=>({...row,count:businessTopics.filter(t=>t.section===row.section).length,questionCount:businessQuestions.filter(q=>q.section===row.section).length}));
