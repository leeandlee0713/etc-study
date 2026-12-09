/** Pick a Korean particle from the final Hangul syllable; quoted labels remain intact. */
export function josa(word:string,pair:'은/는'|'이/가'|'을/를'|'과/와'|'으로/로'|'이라고/라고'='을/를'){
 const last=word.replace(/[\s\p{P}\p{S}]+$/gu,'').at(-1)??'';const code=last.codePointAt(0)??0;
 let tail=code>=0xac00&&code<=0xd7a3?(code-0xac00)%28:0;
 if(/[013678]/.test(last))tail=last==='1'||last==='7'||last==='8'?8:1;
 const [closed,open]=pair.split('/');return word+(tail&&!(pair==='으로/로'&&tail===8)?closed:open);
}
export function initialHint(word:string){const initials='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';return [...word].map(c=>{const n=c.charCodeAt(0)-0xac00;return n>=0&&n<=11171?initials[Math.floor(n/588)]:/[A-Za-z]/.test(c)?'·':c;}).join('');}
export function normalizeParticles(text:string){
 let value=text.replace(/([가-힣A-Za-z0-9 ]+?)(을\(를\)|이\(가\)|은\(는\)|과\(와\)|와\(과\))/g,(_,word:string,pair:string)=>josa(word,pair.startsWith('을')?'을/를':pair.startsWith('이')?'이/가':pair.startsWith('은')?'은/는':'과/와'));
 value=value.replace(/([「『‘“'\"])([^「『‘“'\"」』’”\n]+)([」』’”'\"])(을|를|은|는|이|가|과|와|이라고|라고)(?=[\s,.?!])/g,(_,left:string,word:string,right:string,particle:string)=>{const pair=['을','를'].includes(particle)?'을/를':['은','는'].includes(particle)?'은/는':['이','가'].includes(particle)?'이/가':['과','와'].includes(particle)?'과/와':'이라고/라고';return left+word+right+josa(word,pair).slice(word.length);});
 return value;
}
