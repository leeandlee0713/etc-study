import assert from 'node:assert/strict';
import {articleSources} from '../src/data/articleSources';
import {emptyData,validateData,validateArticle} from '../src/lib/store';
import {articlePool,makeRecommendations} from '../src/lib/recommendations';
import {seoulDate,safeUrl} from '../src/lib/utils';
const clone=()=>structuredClone(emptyData);
assert.equal(seoulDate(new Date('2026-12-03T15:00:00Z')),'2026-12-04');
assert.equal(seoulDate(new Date('2026-12-03T14:59:59Z')),'2026-12-03');
assert.equal(safeUrl('javascript:alert(1)'),'');
assert.equal(safeUrl('https://example.org/a'),'https://example.org/a');
assert.ok(validateData(clone()));
assert.ok(articleSources.every(validateArticle));
assert.equal(new Set(articleSources.map(a=>a.id)).size,articleSources.length);
assert.equal(new Set(articleSources.map(a=>a.url)).size,articleSources.length);
const day=makeRecommendations(clone(),articleSources,'2026-12-04');
const again=makeRecommendations(clone(),articleSources,'2026-12-04');
assert.deepEqual(day.recommendations[0].slots,again.recommendations[0].slots);
assert.equal(makeRecommendations(day,articleSources,'2026-12-04'),day);
assert.equal(Object.keys(day.recommendations[0].slots).length,3);
let rerolled=day;
for(let i=0;i<7;i++)rerolled=makeRecommendations(rerolled,articleSources,'2026-12-04',true);
assert.equal(rerolled.recommendations[0].rerolls,7);
assert.equal(rerolled.recommendations[0].versions?.length,7);
assert.ok(validateData(rerolled));
const future={...articleSources[0],id:'future-test',availableFrom:'2027-01-01'};
let state=clone();
for(let n=0;n<80;n++){
 const date=seoulDate(new Date(Date.UTC(2026,11,4+n)));
 const next=makeRecommendations(state,[...articleSources,future],date);
 for(const id of Object.values(next.recommendations[0].slots)){
  const a=next.recommendations[0].snapshots?.[id];assert.ok(a);
  const used=state.seen[a.group]??[];
  const all=articleSources.filter(x=>x.group===a.group);
  if(used.length<all.length)assert.ok(!used.includes(id),'no repeat before group pool consumed');
 }
 if(date<'2027-01-01')assert.ok(!Object.values(next.recommendations[0].slots).includes(future.id));
 state=next;
}
const bad=clone();(bad as any).archives=[{id:'bad'}];assert.ok(!validateData(bad));
const badImage=clone();badImage.images.x='data:text/html;base64,PGgxPg==';assert.ok(!validateData(badImage));
const removed={...clone(),hiddenArticleIds:[articleSources[0].id]};assert.ok(!articlePool(articleSources,removed).some(a=>a.id===articleSources[0].id));
console.log(JSON.stringify({passed:true,checks:['Seoul midnight','safe URLs','schema validation','article IDs/URLs','stable daily seeds','unlimited rerolls','no repeated exposure until exhaustion','custom future eligibility','invalid backup rejection'],articleCount:articleSources.length}));
