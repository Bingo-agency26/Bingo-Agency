import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { SITE, slugify, normalizeArticles } from './article-content.mjs';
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
const directory = 'content/articles';
const entries = [];
for (const file of await readdir(directory)) {
  if (!file.endsWith('.json')) continue;
  const data = JSON.parse(await readFile(directory + '/' + file, 'utf8'));
  if (data.published !== true) continue;
  const slug = slugify(file.slice(0, -5));
  const image = data.image;
  if (typeof image !== 'string' || !image.startsWith('/uploads/') || new URL(image, SITE).origin !== SITE)
    throw Error('Photo de couverture invalide pour ' + file);
  entries.push({ ...data, id: 'cms-' + slug, slug, image: new URL(image, SITE).href });
}
const used = new Set(articles.map(a => a.slug));
for (const article of normalizeArticles(entries)) {
  if (used.has(article.slug)) throw Error('Adresse déjà utilisée : ' + article.slug);
  articles.push(article);
}
articles.sort((a,b) => b.date.localeCompare(a.date));
await mkdir('generated' , { recursive: true });
await writeFile('generated/articles.json', JSON.stringify(articles, null, 2) + '\n');
console.log(`${articles.length} articles publics préparés ; aucun accès à la base de brouillons.`);
