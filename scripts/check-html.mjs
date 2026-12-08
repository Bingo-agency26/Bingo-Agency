import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { paths, getMetadata } from '../dist-ssr/entry-server.js';
const titles=new Set();
for(const path of paths) {
 const html=await readFile(`dist${path}index.html`,'utf8');
 assert.equal((html.match(/<title>/g)||[]).length,1,`${path}: title`);
 assert.equal((html.match(/<meta name="description"/g)||[]).length,1,`${path}: description`);
 assert.equal((html.match(/rel="canonical"/g)||[]).length,1,`${path}: canonical`);
 if(path !== '/admin/') assert.equal((html.match(/<h1[\s>]/g)||[]).length,1,`${path}: H1`);
 const title=getMetadata(path).title; assert.ok(!titles.has(title),`${path}: duplicate title`); titles.add(title);
 assert.doesNotMatch(html,/<a[^>]*href="#\//,`${path}: hash routes`);
 if(path.startsWith('/blog/') && path !== '/blog/') {
  assert.match(html,/application\/ld\+json/); assert.doesNotMatch(html,/https:\/\/bingoagency\.fr/);
  assert.match(html,/class="article-content/); assert.match(html,/href="\/contact\/"/);
 }
}
const sitemap=await readFile('dist/sitemap.xml','utf8');
assert.doesNotMatch(sitemap,/#|\/admin/);
assert.equal((sitemap.match(/<loc>/g)||[]).length,paths.length-1);
const notFound=await readFile('dist/404.html','utf8'); assert.match(notFound,/noindex,follow/); assert.match(notFound,/Page introuvable/);
console.log(`HTML vérifié pour ${paths.length} pages : titres, descriptions, canonical, H1, sitemap et 404.`);
