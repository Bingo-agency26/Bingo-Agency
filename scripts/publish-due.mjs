// Publie les articles programmés dont la date est passée.
// Un fichier de content/scheduled rejoint content/articles ; sa date est celle prévue.
import { readdir, readFile, rename, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const isDue = (article, now = new Date()) => {
  const date = new Date(article.date);
  if (!Number.isFinite(date.getTime())) throw Error('Date invalide : ' + article.date);
  return article.published === true && date <= now;
};

export async function publishDue(now = new Date(), root = '.') {
  const moved = [];
  const files = (await readdir(`${root}/content/scheduled`).catch(() => [])).filter(f => f.endsWith('.json')).sort();
  for (const file of files) {
    const source = `${root}/content/scheduled/${file}`;
    if (!isDue(JSON.parse(await readFile(source, 'utf8')), now)) continue;
    const target = `${root}/content/articles/${file}`;
    if (await access(target).then(() => true, () => false)) throw Error('Article déjà en ligne : ' + file);
    await rename(source, target);
    moved.push(file.slice(0, -5));
  }
  return moved;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log((await publishDue()).join(' '));
