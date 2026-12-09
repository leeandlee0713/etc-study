import {publicAsset} from './paths';
import {useEffect} from 'react';
import type {AppData,Article,FreshArticleStatus} from '../types';
import {useStore,validateArticle} from './store';
import {articleSources} from '../data/articleSources';
import {allowedArticleUrl,canonicalArticleUrl} from '../../server/articlePolicy';
export function refreshStatusText(status:FreshArticleStatus|undefined,lang:'ko'|'en'){
 if(!status)return '최신 글 확인 중…';
 const failed=new Set(status.failedGroups.filter(g=>g.startsWith(lang))).size;
 if(status.error?.startsWith('기사 갱신 지연'))return status.error;
 if(status.error||failed===(lang==='ko'?4:3))return '실시간 갱신 실패 · 저장된 목록에서 추천';
 return failed?`일부 링크 풀 갱신 · ${failed}개 출처는 저장된 목록에서 추천`:'링크 풀 갱신 완료';
}
export function mergeFreshArticles(d:AppData,items:Article[],updatedAt:string,failedGroups:string[]):AppData{
 const old=new Map((d.freshArticles??[]).map(a=>[canonicalArticleUrl(a.url),a]));
 const existing=new Set([...articleSources,...d.customArticles].map(a=>canonicalArticleUrl(a.url)));
 const now=new Date().toISOString();
 for(const a of items){if(!validateArticle(a)||!allowedArticleUrl(a.group,a.url))continue;const url=canonicalArticleUrl(a.url);if(existing.has(url))continue;const previous=old.get(url);old.set(url,{...a,url,id:previous?.id??a.id,addedAt:previous?.addedAt??now});}
 return {...d,freshArticles:[...old.values()],freshStatus:{attemptedAt:now,updatedAt,failedGroups}};
}
let fetchPromise:Promise<any>|undefined;
function requestFresh(){if(!fetchPromise)fetchPromise=fetch(publicAsset('api/fresh-articles.json?v=4'),{headers:{Accept:'application/json'},signal:AbortSignal.timeout(30000)}).then(async r=>{if(!r.ok||!r.headers.get('content-type')?.includes('application/json'))throw new Error('실시간 갱신 실패');return r.json();});return fetchPromise;}
export function useFreshArticles(){const {update}=useStore();useEffect(()=>{let active=true;requestFresh().then(value=>{if(!active)return;if(!Array.isArray(value.articles)||typeof value.updatedAt!=='string'||!Number.isFinite(Date.parse(value.updatedAt)))throw new Error('갱신 응답 형식 오류');const failed=Object.entries(value.groups??{}).filter(([,v]:[string,any])=>!v.ok).map(([g])=>g);update(d=>{const next=mergeFreshArticles(d,value.articles,value.updatedAt,failed);if(!value.expiresAt||Date.parse(value.expiresAt)<=Date.now())next.freshStatus={...next.freshStatus!,error:'기사 갱신 지연 · 저장된 목록에서 추천'};return next;});}).catch(()=>{if(active)update(d=>({...d,freshStatus:{attemptedAt:new Date().toISOString(),updatedAt:d.freshStatus?.updatedAt,failedGroups:['ko-A-cha','ko-A-lee','ko-B-sci','ko-B-lit','en-iwf','en-skc','en-ath'],error:'실시간 갱신 실패 · 저장된 목록에서 추천'}}));});return ()=>{active=false;};},[]);}
