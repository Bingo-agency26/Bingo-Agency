import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { render, paths, getMetadata } from '../dist-ssr/entry-server.js';
const template = await readFile('dist/index.html','utf8');
const escape = s => String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function page(path) {
  const m = getMetadata(path);
  const head = `<title>${escape(m.title)}</title><meta name="description" content="${escape(m.description)}"><meta name="robots" content="${m.noindex?'noindex,follow':'index,follow'}"><link rel="canonical" href="${escape(m.canonical)}">` +
    Object.entries({'og:title':m.title,'og:description':m.description,'og:url':m.canonical,'og:type':m.article?'article':'website','og:image':m.image}).map(([property,value])=>`<meta property="${property}" content="${escape(value)}">`).join('') +
    (m.schema?`<script id="article-schema" type="application/ld+json">${JSON.stringify(m.schema).replaceAll('<','\\u003c')}</script>`:'');
  return template.replace(/<title>[\s\S]*?<\/title>/,'').replace(/<meta name="description"[^>]*>/,'').replace('</head>',head+'</head>').replace('<div id="root"></div>',`<div id="root">${render(path)}</div>`);
}
for(const path of paths) { const dir=`dist${path}`; await mkdir(dir,{recursive:true}); await writeFile(`${dir}index.html`,page(path)); }
await writeFile('dist/404.html',page('/404/'));
const entries = paths.filter(path=>!getMetadata(path).noindex).map(path=>{
  const m=getMetadata(path); const date=m.article?.modified || m.article?.date;
  return `<url><loc>${escape(m.canonical)}</loc>${date?`<lastmod>${escape(date.slice(0,10))}</lastmod>`:''}</url>`;
});
await writeFile('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join('\n')}</urlset>\n`);
await writeFile('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: https://www.bingo-agency.fr/sitemap.xml\n');
console.log(`${paths.length} pages HTML générées, plus la vraie page 404.`);
