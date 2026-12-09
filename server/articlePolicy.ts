import type {ArticleGroup} from '../src/types';
export const SOURCE_POLICY:Record<ArticleGroup,{source:string;domains:string[];feeds:string[];query:string;required?:string}>={
 'ko-A-cha':{source:'법률신문',domains:['lawtimes.co.kr','hani.co.kr','khan.co.kr'],feeds:['https://cdn.lawtimes.co.kr/rss/gn_rss_allArticle.xml'],query:'차병직 칼럼 법률신문',required:'차병직'},
 'ko-A-lee':{source:'이동진 블로그·씨네21',domains:['cine21.com','blog.naver.com','m.blog.naver.com'],feeds:['https://rss.blog.naver.com/lifeisntcool.xml'],query:'이동진 평론가 칼럼 씨네21',required:'이동진'},
 'ko-B-sci':{source:'과학·IT 매체',domains:['zdnet.co.kr','dongascience.com','sciencetimes.co.kr','bloter.net'],feeds:['https://feeds.feedburner.com/zdkorea'],query:'과학 IT 칼럼 지디넷코리아 동아사이언스'},
 'ko-B-lit':{source:'문학 매체',domains:['ch.yes24.com','magazine.changbi.com','munhak.com','munhakdongne.com','news.kyobobook.co.kr'],feeds:[],query:'채널예스 문학 작가 칼럼'},
 'en-iwf':{source:'Inside World Football',domains:['insideworldfootball.com'],feeds:['https://www.insideworldfootball.com/feed/'],query:'site:insideworldfootball.com football columnists'},
 'en-skc':{source:'SkillCorner',domains:['skillcorner.com'],feeds:[],query:'site:skillcorner.com/news-analysis football'},
 'en-ath':{source:'The Athletic',domains:['nytimes.com','theathletic.com'],feeds:[],query:'site:nytimes.com/athletic/ football soccer'}
};
export function canonicalArticleUrl(value:string){try{const u=new URL(value);if(u.protocol!=='https:'&&u.protocol!=='http:')return '';if(u.username||u.password)return '';u.hash='';for(const k of [...u.searchParams.keys()])if(/^utm_|^(fbclid|gclid|ref|source|fromRss|trackingCode)$/i.test(k))u.searchParams.delete(k);u.searchParams.sort();return u.href.replace(/\/$/,'');}catch{return '';}}
export function allowedArticleUrl(group:ArticleGroup,value:string){try{const u=new URL(value),host=u.hostname.toLowerCase().replace(/^www\./,'');if(!SOURCE_POLICY[group]?.domains.some(d=>host===d||host.endsWith('.'+d)))return false;if(group==='en-ath'&&host.endsWith('nytimes.com')&&!u.pathname.startsWith('/athletic/'))return false;if(group==='ko-A-lee'&&host.endsWith('blog.naver.com')&&u.pathname.split('/')[1]!=='lifeisntcool'&&!(u.pathname==='/PostView.naver'&&u.searchParams.get('blogId')==='lifeisntcool'))return false;return !!canonicalArticleUrl(value);}catch{return false;}}
