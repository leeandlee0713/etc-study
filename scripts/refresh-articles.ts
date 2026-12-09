import {mkdir, writeFile} from 'node:fs/promises';
import {collectFreshArticles} from '../server/freshArticles';

// Only public article metadata is deployed. Credentials stay in Actions.
const snapshot = await collectFreshArticles({
  NAVER_CLIENT_ID: process.env.NAVER_CLIENT_ID,
  NAVER_CLIENT_SECRET: process.env.NAVER_CLIENT_SECRET,
  BRAVE_SEARCH_API_KEY: process.env.BRAVE_SEARCH_API_KEY,
  GOOGLE_SEARCH_API_KEY: process.env.GOOGLE_SEARCH_API_KEY,
  GOOGLE_SEARCH_ENGINE_ID: process.env.GOOGLE_SEARCH_ENGINE_ID,
});
await mkdir('public/api', {recursive: true});
await writeFile('public/api/fresh-articles.json', JSON.stringify(snapshot));
await writeFile('public/.nojekyll', '');
const successful = Object.values(snapshot.groups).filter(group => group.ok).length;
console.log(`Articles: ${snapshot.articles.length} public links, ${successful}/${Object.keys(snapshot.groups).length} sources refreshed. Other sources use the bundled archive.`);
