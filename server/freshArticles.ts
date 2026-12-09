import type {Article,ArticleGroup} from '../src/types';
import {SOURCE_POLICY,allowedArticleUrl,canonicalArticleUrl} from './articlePolicy';
export interface ArticleCacheBucket {get:(key:string)=>Promise<{json:()=>Promise<FreshResponse>}|null>;put:(key:string,value:string,options?:{httpMetadata:{contentType:string}})=>Promise<unknown>}
export interface ArticleEnv {BRAVE_SEARCH_API_KEY?:string;NAVER_CLIENT_ID?:string;NAVER_CLIENT_SECRET?:string;GOOGLE_SEARCH_API_KEY?:string;GOOGLE_SEARCH_ENGINE_ID?:string;ARTICLE_CACHE?:ArticleCacheBucket}
interface Metadata {title:string;url:string;publishedAt:string;author?:string;verificationText?:string}
export interface FreshResponse {articles:Article[];updatedAt:string;expiresAt:string;groups:Record<string,{ok:boolean;count:number;method:string;reason?:string}>;cached:boolean}
const TTL=21600;
const STORED_KEY='fresh-articles-v4.json';
const decode=(s:string)=>s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1').replace(/<[^>]*>/g,'').replace(/&(?:amp|lt|gt|quot|apos|nbsp);|&#(?:x[\da-f]+|\d+);/gi,x=>{const named:Record<string,string>={'&amp;':'&','&lt;':'<','&gt;':'>','&quot;':'"','&apos;':"'",'&nbsp;':' '};if(named[x])return named[x];const n=x.startsWith('&#x')?parseInt(x.slice(3),16):parseInt(x.slice(2),10);return Number.isFinite(n)&&n<=0x10ffff?String.fromCodePoint(n):'';}).replace(/\s+/g,' ').trim();
const element=(s:string,tag:string)=>decode(s.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tag}>`,'i'))?.[1]??'');
const iso=(s:string)=>{const n=Date.parse(s);return Number.isFinite(n)?new Date(n).toISOString():'';};
export function parseFeed(xml:string):Metadata[]{
 if(!/<(?:rss|feed)(?:\s|>)/i.test(xml))throw new Error('피드 형식이 아닙니다.');
 const blocks=[...xml.matchAll(/<(item|entry)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)].slice(0,100);
 return blocks.map(([,kind,body])=>({title:element(body,'title'),url:element(body,'feedburner:origLink')||element(body,'link')||decode(body.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?>/i)?.[1]??''),publishedAt:iso(element(body,'pubDate')||element(body,'published')||element(body,'updated')),author:element(body,'dc:creator')||element(body,'author')})).filter(x=>x.title&&x.url);
}
async function textRequest(url:string,headers:Record<string,string>={}){const r=await fetch(url,{headers:{Accept:'application/rss+xml,application/atom+xml,application/xml,application/json;q=0.9',...headers},signal:AbortSignal.timeout(6000),redirect:'follow'});if(!r.ok)throw new Error(`외부 응답 ${r.status}`);const value=await r.text();if(value.length>2500000)throw new Error('피드 크기 제한 초과');return value;}
function itemId(s:string){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return 'fresh-'+(h>>>0).toString(36);}
export function acceptMetadata(group:ArticleGroup,item:Metadata,now:string):Article|undefined{
 const url=canonicalArticleUrl(item.url),policy=SOURCE_POLICY[group];
 if(!url||!allowedArticleUrl(group,url)||!item.title||item.title.length>500)return;
 if(group==='ko-B-sci'&&(/^(\[|【)?(인사|부고|동정|인물동정|채용|모집)/.test(item.title)||!/(AI|인공지능|과학|연구|반도체|기술|양자|핵융합|우주|로봇|데이터|클라우드|보안|소프트웨어|컴퓨팅|생명|기후|에너지|배터리|디지털|인터넷)/i.test(item.title)))return;
 if(policy.required&&!`${item.title} ${item.author??''} ${item.verificationText??''}`.includes(policy.required))return;
 if(item.publishedAt&&Date.parse(item.publishedAt)>Date.parse(now)+86400000)return;
 const host=new URL(url).hostname;const source=host.endsWith('blog.naver.com')?'이동진 블로그':host.includes('zdnet')?'ZDNet Korea':host.includes('dongascience')?'동아사이언스':host.includes('sciencetimes')?'사이언스타임즈':host.includes('bloter')?'블로터':host.includes('yes24')?'채널예스':host.includes('changbi')?'창비':host.includes('kyobobook')?'교보문고 북뉴스':policy.source;
 return {id:itemId(url),group,source,author:item.author||'',title:decode(item.title),url,publishedAt:item.publishedAt?iso(item.publishedAt):'',lang:group.startsWith('ko')?'ko':'en',paywall:group==='en-ath',fetchedAt:now};
}
async function search(group:ArticleGroup,env:ArticleEnv):Promise<{items:Metadata[];method:string}>{
 const policy=SOURCE_POLICY[group];
 try {if(group.startsWith('ko')&&env.NAVER_CLIENT_ID&&env.NAVER_CLIENT_SECRET){const u=new URL('https://openapi.naver.com/v1/search/news.json');u.searchParams.set('query',policy.query);u.searchParams.set('sort','date');u.searchParams.set('display','30');const d=JSON.parse(await textRequest(u.href,{'X-Naver-Client-Id':env.NAVER_CLIENT_ID,'X-Naver-Client-Secret':env.NAVER_CLIENT_SECRET}));const items=(d.items??[]).map((x:any)=>({title:decode(x.title??''),url:x.originallink||x.link,publishedAt:iso(x.pubDate),verificationText:decode(x.description??'')}));if(items.some((x:Metadata)=>acceptMetadata(group,x,new Date().toISOString())))return {items,method:'Naver Search'};}} catch {}
 try {if(env.BRAVE_SEARCH_API_KEY){const u=new URL('https://api.search.brave.com/res/v1/web/search');u.searchParams.set('q',policy.query);u.searchParams.set('freshness','pm');u.searchParams.set('count','20');u.searchParams.set('text_decorations','false');const d=JSON.parse(await textRequest(u.href,{'X-Subscription-Token':env.BRAVE_SEARCH_API_KEY}));const items=(d.web?.results??[]).map((x:any)=>({title:decode(x.title??''),url:x.url,publishedAt:'',verificationText:decode(x.description??'')}));if(items.some((x:Metadata)=>acceptMetadata(group,x,new Date().toISOString())))return {items,method:'Brave Search'};}} catch {}
 try {if(env.GOOGLE_SEARCH_API_KEY&&env.GOOGLE_SEARCH_ENGINE_ID){const u=new URL('https://customsearch.googleapis.com/customsearch/v1');u.searchParams.set('key',env.GOOGLE_SEARCH_API_KEY);u.searchParams.set('cx',env.GOOGLE_SEARCH_ENGINE_ID);u.searchParams.set('q',policy.query);u.searchParams.set('dateRestrict','m6');u.searchParams.set('sort','date');u.searchParams.set('num','10');const d=JSON.parse(await textRequest(u.href));return {method:'Google Search',items:(d.items??[]).map((x:any)=>{const meta=x.pagemap?.metatags?.[0]??{};return {title:decode(x.title??''),url:x.link,publishedAt:iso(meta['article:published_time']||meta.date||''),author:meta.author||'',verificationText:decode(x.snippet??'')};})};}} catch {}
 throw new Error('검색 API 키 미설정·조회 실패 또는 적합한 결과 없음');
}
export async function collectFreshArticles(env:ArticleEnv):Promise<FreshResponse>{
 const now=new Date().toISOString(),groups:FreshResponse['groups']={},articles:Article[]=[];
 await Promise.all(Object.entries(SOURCE_POLICY).map(async([key,policy])=>{const group=key as ArticleGroup;let items:Metadata[]=[],method='RSS',reason='';
  await Promise.all(policy.feeds.map(async url=>{try{const found=parseFeed(await textRequest(url)).map(item=>group==='ko-A-lee'&&url==='https://rss.blog.naver.com/lifeisntcool.xml'&&allowedArticleUrl(group,item.url)?{...item,author:'이동진'}:item);items.push(...found.filter(x=>acceptMetadata(group,x,now)));}catch(e){reason=(e as Error).message;}}));
  if(!items.length){method=policy.feeds.length?'RSS → Search':'Search';try{const result=await search(group,env);items=result.items;method=result.method;}catch(e){reason=(e as Error).message;}}
  const accepted=items.map(x=>acceptMetadata(group,x,now)).filter((a):a is Article=>!!a).slice(0,30);articles.push(...accepted);groups[group]={ok:accepted.length>0,count:accepted.length,method,reason:accepted.length?undefined:reason||'조건에 맞는 최신 글 없음'};
 }));
 const deduped=[...new Map(articles.map(a=>[a.url,a])).values()].sort((a,b)=>b.publishedAt.localeCompare(a.publishedAt));
 return {articles:deduped,updatedAt:now,expiresAt:new Date(Date.parse(now)+TTL*1000).toISOString(),groups,cached:false};
}
let memory:FreshResponse|undefined,inflight:Promise<FreshResponse>|undefined;
export async function freshArticles(request:Request,env:ArticleEnv,ctx?:{waitUntil:(p:Promise<unknown>)=>void}):Promise<Response>{
 if(request.method!=='GET')return new Response('Method not allowed',{status:405,headers:{Allow:'GET'}});
 const key=new Request(new URL('/api/fresh-articles-cache-v4',request.url).href);
 let cache:Cache|undefined;if(!env.ARTICLE_CACHE)try{cache=(globalThis as any).caches?.default;}catch{console.warn('fresh_articles_edge_cache_unavailable');}
 const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':`public, max-age=0, s-maxage=${TTL}`,'X-Content-Type-Options':'nosniff','X-Article-Service-Version':'4'};
 try{
  if(env.ARTICLE_CACHE){try{const object=await env.ARTICLE_CACHE.get(STORED_KEY);if(object){const data=await object.json();if(Array.isArray(data.articles)&&Date.parse(data.expiresAt)>Date.now())return new Response(JSON.stringify({...data,cached:true}),{headers:{...headers,'X-Article-Cache':'r2'}});}}catch{console.warn('fresh_articles_persistent_cache_read_unavailable');}}
  if(cache){try{const hit=await cache.match(key);if(hit){const data=await hit.json();if(Array.isArray(data.articles)&&Date.parse(data.expiresAt)>Date.now())return new Response(JSON.stringify({...data,cached:true}),{headers});}}catch{console.warn('fresh_articles_edge_cache_read_unavailable');}}
  if(memory&&Date.parse(memory.expiresAt)>Date.now())return new Response(JSON.stringify({...memory,cached:true}),{headers});
  if(!inflight)inflight=collectFreshArticles(env).finally(()=>{inflight=undefined;});
  memory=await inflight;const response=new Response(JSON.stringify(memory),{headers:{...headers,'X-Article-Cache':'fresh'}});
  if(env.ARTICLE_CACHE){try{await env.ARTICLE_CACHE.put(STORED_KEY,JSON.stringify(memory),{httpMetadata:{contentType:'application/json'}});}catch{console.warn('fresh_articles_persistent_cache_write_unavailable');}}
  if(cache){const cached=new Response(JSON.stringify(memory),{headers:{...headers,'Cache-Control':`public, max-age=${TTL}`}});const save=Promise.resolve().then(()=>cache.put(key,cached)).catch(()=>{console.warn('fresh_articles_edge_cache_write_unavailable');});if(ctx)ctx.waitUntil(save);else await save;}
  return response;
 }catch(e){console.error('fresh_articles_collection_failed',e instanceof Error?e.name:'unknown');return new Response(JSON.stringify({articles:[],error:'실시간 갱신 실패 · 저장된 목록에서 추천'}),{status:503,headers:{...headers,'Cache-Control':'no-store'}});}
}
