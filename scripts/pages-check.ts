import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {topics, questions} from '../src/data';
import {allowedArticleUrl} from '../server/articlePolicy';
import {publicAsset} from '../src/lib/paths';

assert.equal(publicAsset('/media/test.webp'), './media/test.webp');
assert.equal(publicAsset('https://example.org/image.webp'), 'https://example.org/image.webp');
assert.equal(publicAsset('data:image/png;base64,AA=='), 'data:image/png;base64,AA==');
const html = await readFile('dist/index.html', 'utf8');
const base = new URL('https://example.github.io/etc-study/');
for (const [, path] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
  if (/^(https?:|data:)/.test(path)) continue;
  const url = new URL(path, base);
  assert.ok(url.pathname.startsWith(base.pathname), `Asset escaped repository path: ${path}`);
  await access(resolve('dist', url.pathname.slice(base.pathname.length)));
}
const mediaPaths = new Set([...topics, ...questions].flatMap(item => item.image?.url?.startsWith('/media/') ? [item.image.url] : []));
assert.ok(mediaPaths.size > 0, 'Expected bundled learning images');
for (const path of mediaPaths) await access(resolve('dist', path.slice(1)));
const snapshot = JSON.parse(await readFile('dist/api/fresh-articles.json', 'utf8'));
assert.ok(Array.isArray(snapshot.articles));
assert.ok(Number.isFinite(Date.parse(snapshot.updatedAt)));
assert.ok(Date.parse(snapshot.expiresAt) > Date.parse(snapshot.updatedAt));
assert.equal(Object.keys(snapshot.groups).length, 7);
for (const article of snapshot.articles) assert.ok(allowedArticleUrl(article.group, article.url));
await access('dist/ETC-STUDY-source.zip');
await access('dist/ETC-STUDY-v2-report.md');
await access('dist/.nojekyll');
console.log(`GitHub Pages checks passed: subpath assets, ${mediaPaths.size} learning images, article snapshot, source ZIP, and report.`);
