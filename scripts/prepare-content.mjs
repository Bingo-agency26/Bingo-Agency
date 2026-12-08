import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { normalizeArticles } from './article-content.mjs';
const rows = JSON.parse(await readFile('content/published.json', 'utf8'));
const overrides = JSON.parse(await readFile('content/article-overrides.json', 'utf8'));
const articles = normalizeArticles(rows, overrides);
await mkdir('generated', { recursive: true });
await writeFile('generated/articles.json', JSON.stringify(articles, null, 2) + '\n');
console.log(`${articles.length} articles publics préparés ; aucun accès à la base de brouillons.`);
