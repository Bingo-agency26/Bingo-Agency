import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { normalizeArticles } from './article-content.mjs';
const rows = JSON.parse(await readFile('content/published.json', 'utf8'));
const overrides = JSON.parse(await readFile('content/article-overrides.json', 'utf8'));
const articles = await Promise.all(normalizeArticles(rows, overrides).map(async article => {
  let fields;
  try {
    fields = JSON.parse(await readFile('content/seo/' + article.slug + '.json', 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') return article;
    throw error;
  }
  const edited = { ...article };
  for (const key of ['title','seoTitle','description','excerpt','content','imageAlt']) {
    const value = fields[key] ?? (key === 'imageAlt' ? '' : null);
    if (typeof value !== 'string' || (key !== 'imageAlt' && !value.trim())) throw Error(article.slug + ' : ' + key);
    edited[key] = value;
  }
  return normalizeArticles([edited])[0];
}));
await mkdir('generated', { recursive: true });
await writeFile('generated/articles.json', JSON.stringify(articles, null, 2) + '\n');
console.log(`${articles.length} articles publics préparés ; aucun accès à la base de brouillons.`);
