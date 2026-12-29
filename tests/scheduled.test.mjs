import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, readdir, readFile } from 'node:fs/promises';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { publishDue, isDue } from '../scripts/publish-due.mjs';
import { normalizeArticles } from '../scripts/article-content.mjs';

const dir = 'content/scheduled';
const scheduled = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.json')).map(f => ({ slug: f.slice(0, -5), ...JSON.parse(readFileSync(`${dir}/${f}`)) })) : [];

test('only articles whose date has passed are published', async () => {
  const root = await mkdtemp(tmpdir() + '/bingo-');
  await mkdir(root + '/content/articles', { recursive: true }); await mkdir(root + '/content/scheduled');
  for (const [name, date] of [['a', '2027-01-05T08:00:00Z'], ['b', '2027-01-12T08:00:00Z']])
    await writeFile(`${root}/content/scheduled/${name}.json`, JSON.stringify({ published: true, date }));
  assert.deepEqual(await publishDue(new Date('2027-01-05T07:59:00Z'), root), []);
  assert.deepEqual(await publishDue(new Date('2027-01-05T08:17:00Z'), root), ['a']);
  assert.deepEqual(await readdir(root + '/content/scheduled'), ['b.json']);
  assert.equal(isDue({ published: false, date: '2020-01-01' }), false);
});

test('scheduled articles are complete and link only to pages already online on their date', () => {
  const online = new Map(JSON.parse(readFileSync('generated/articles.json')).map(a => [a.slug, a.date]));
  const all = new Map([...online, ...scheduled.map(a => [a.slug, a.date])]);
  assert.equal(all.size, online.size + scheduled.length, 'adresse en double');
  normalizeArticles(scheduled.map(a => ({ ...a, id: 'cms-' + a.slug })));
  for (const a of scheduled) {
    assert.equal(a.published, true); assert.ok(a.seoTitle.length <= 65, a.slug + ' : titre Google trop long');
    assert.ok(a.description.length <= 160, a.slug + ' : description trop longue');
    assert.ok(existsSync('public' + a.image), a.slug + ' : couverture absente');
    assert.doesNotMatch(a.content, /€|\beuros?\b/i, a.slug + ' : prix');
    for (const [, slug] of a.content.matchAll(/href="\/blog\/([^"/]+)\//g)) {
      assert.ok(all.has(slug), `${a.slug} : lien vers ${slug}`);
      assert.ok(new Date(all.get(slug)) < new Date(a.date), `${a.slug} : lien vers un article pas encore en ligne`);
    }
  }
});
