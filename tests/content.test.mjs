import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { cleanContent, normalizeArticles } from '../scripts/article-content.mjs';
import { legacyDestination } from '../lib/legacy-urls.mjs';
import { draftPayload, emptyDraft, validateDraft } from '../lib/editorial.mjs';
const rows=JSON.parse(readFileSync('content/published.json'));
const overrides=JSON.parse(readFileSync('content/article-overrides.json'));
test('all existing articles survive with unique addresses and one heading owned by the page',()=>{
 const articles=normalizeArticles(rows,overrides);
 assert.equal(articles.length,10); assert.equal(new Set(articles.map(a=>a.slug)).size,10);
 for(const a of articles) { assert.ok(a.content.length>100); assert.doesNotMatch(a.content,/<(?:h1|script|meta|title)\b/i); assert.ok(a.description); }
});
test('article HTML cannot inject scripts, event handlers, frames, or unsafe links',()=>{
 const result=cleanContent('<h1>Titre</h1><script>alert(1)</script><iframe src="x"></iframe><img src="https://example.com/a.png" onerror="alert(1)"><a href="javascript:alert(1)">x</a><title>bad</title>');
 assert.doesNotMatch(result,/script|onerror|iframe|<title|<h1/i); assert.doesNotMatch(result,/Titre/);
});
test('duplicate URLs and draft rows fail closed in the published catalogue',()=>{
 assert.throws(()=>normalizeArticles([rows[0],rows[0]]),/double/);
 assert.throws(()=>normalizeArticles([{...rows[0],status:'draft'}]),/brouillon/);
});
test('legacy hashes resolve locally while ordinary anchors and external targets remain untouched',()=>{
 assert.equal(legacyDestination('#/blog'),'/blog/');
 assert.equal(legacyDestination('#blog/creation-de-site-internet-toulouse'),'/blog/creation-site-internet-toulouse/');
 assert.equal(legacyDestination('#contenu'),null); assert.equal(legacyDestination('#//evil.test'),null);
});
test('draft exports cannot request publication or carry unexpected privileged fields',()=>{
 const payload=draftPayload({...emptyDraft(),status:'published',approved:true});
 assert.equal(payload.status,'draft'); assert.equal(payload.approved,undefined);
});
test('editorial review detects keyword conflicts without enforcing keyword repetition',()=>{
 const draft={...emptyDraft(),title:'Autre angle',slug:'autre-angle',seoTitle:'Titre SEO',description:'Description',keyword:'Agence SEO Toulouse',intent:'commerciale',content:'Texte court utile.'};
 const result=validateDraft(draft,[{title:'Titre existant',slug:'autre',keyword:'agence seo toulouse'}]);
 assert.equal(result.errors.length,0); assert.equal(result.conflicts.length,1);
});

test('plain-text metadata is not double-escaped',()=>{
 const result=normalizeArticles([{...rows[0],title:'Sites & PME',excerpt:'Web & publicité',content:'<p>Contenu</p>'}]);
 assert.equal(result[0].title,'Sites & PME'); assert.equal(result[0].description,'Web & publicité');
});
test('editorial register covers every public article with the same keyword and URL',()=>{
 const registry=JSON.parse(readFileSync('content/editorial-register.json'));
 const articles=normalizeArticles(rows,overrides);
 assert.equal(registry.length,articles.length);
 for(const a of articles) { const entry=registry.find(r=>r.id===a.id); assert.equal(entry.keyword,a.keyword); assert.equal(entry.url,`https://www.bingo-agency.fr/blog/${a.slug}/`); }
});
