import assert from 'node:assert/strict';
import {freshArticles,type ArticleCacheBucket} from '../server/freshArticles';
let stored:string|undefined,reads=0,writes=0,network=0;
const bucket:ArticleCacheBucket={
 async get(){reads++;return stored?{json:async()=>JSON.parse(stored!)}:null;},
 async put(key,value){assert.equal(key,'fresh-articles-v4.json');stored=value;writes++;},
};
const fetchBefore=globalThis.fetch;
globalThis.fetch=async()=>{network++;return new Response('<rss><channel><item><title>AI 연구의 새 결과</title><link>https://zdnet.co.kr/view/?no=123456789</link><pubDate>Thu, 03 Dec 2026 10:00:00 GMT</pubDate><description>본문은 캐시하지 않는다</description></item></channel></rss>');};
try{
 const request=new Request('https://test.example/api/fresh-articles?v=4');
 const first=await freshArticles(request,{ARTICLE_CACHE:bucket});
 const data=await first.json();assert.equal(first.status,200);assert(data.articles.length>0);
 assert.equal(writes,1);assert(stored);assert(!stored.includes('본문은 캐시하지 않는다'));
 assert.equal(Date.parse(data.expiresAt)-Date.parse(data.updatedAt),21600000);
 const before=network;
 const second=await freshArticles(request,{ARTICLE_CACHE:bucket});
 const cached=await second.json();assert.equal(second.headers.get('X-Article-Cache'),'r2');
 assert.equal(cached.cached,true);assert.equal(cached.updatedAt,data.updatedAt);
 assert.equal(network,before);assert.equal(writes,1);assert.equal(reads,2);
 console.log('PASS: persistent article metadata cache, six-hour TTL, repeat requests without external calls, no article body stored.');
}finally{globalThis.fetch=fetchBefore;}
