import type {AppData,Article,ArticleGroup,DailyRecommendation} from '../types';
import {hash,mulberry32,seoulDate} from './utils';
import {canonicalArticleUrl} from '../../server/articlePolicy';
export function articlePool(base:Article[],d:AppData){const all=[...base,...(d.freshArticles??[]),...d.customArticles];const byUrl=new Map<string,Article>();for(const a of all){if(!d.hiddenArticleIds.includes(a.id))byUrl.set(canonicalArticleUrl(a.url),a);}return [...byUrl.values()];}
export function makeRecommendations(d:AppData,pool:Article[],date=seoulDate(),reroll=false):AppData{
 const current=d.recommendations.find(x=>x.date===date);if(current&&!reroll)return d;
 const rounds=current?(current.rerolls+1):0,rng=mulberry32(hash(date+':'+rounds)),seen={...d.seen},slots:Record<string,string>={},snapshots={...(current?.snapshots??{})};
 const eligible=pool.filter(a=>!a.availableFrom||a.availableFrom<=date);
 const choose=(slot:string,groups:ArticleGroup[])=>{const validGroups=groups.filter(g=>eligible.some(a=>a.group===g));if(!validGroups.length)return;const unseenGroups=validGroups.filter(g=>eligible.some(a=>a.group===g&&!(seen[g]??[]).includes(a.id)));const choices=unseenGroups.length?unseenGroups:validGroups;const group=choices[Math.floor(rng()*choices.length)],all=eligible.filter(a=>a.group===group);let used=seen[group]??[];let candidates=all.filter(a=>!used.includes(a.id));if(!candidates.length){used=[];candidates=all;}const avoidPrevious=candidates.filter(a=>!Object.values(current?.slots??{}).includes(a.id));if(avoidPrevious.length)candidates=avoidPrevious;const selected=candidates[Math.floor(rng()*candidates.length)];slots[slot]=selected.id;snapshots[selected.id]=selected;seen[group]=[...used,selected.id];};
 choose('koA',['ko-A-cha','ko-A-lee']);choose('koB',['ko-B-sci','ko-B-lit']);choose('en',['en-iwf','en-skc','en-ath']);
 const record:DailyRecommendation={date,slots,rerolls:rounds,snapshots,versions:current?[...(current.versions??[]),current.slots]:[]};
 return {...d,seen,recommendations:[record,...d.recommendations.filter(x=>x.date!==date)]};
}
