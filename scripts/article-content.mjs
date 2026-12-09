import sanitizeHtml from 'sanitize-html';

export const SITE = 'https://www.bingo-agency.fr';
export const slugify = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const plainText = (html) => sanitizeHtml(html, { allowedTags: [], allowedAttributes: {} }).replace(/&(amp|quot|apos|lt|gt|nbsp);/g, (_, entity) => ({amp:'&',quot:'\"',apos:"'",lt:'<',gt:'>',nbsp:' '})[entity]).replace(/&#(x[0-9a-f]+|[0-9]+);/gi, (_, n) => String.fromCodePoint(n[0].toLowerCase() === 'x' ? parseInt(n.slice(1),16) : Number(n))).replace(/\s+/g, ' ').trim();
const cleanUrl = (value) => {
  if (!value) return '';
  if (value.startsWith('#/')) return value.slice(1);
  return value.replace(/^https?:\/\/(?:www\.)?bingoagency\.fr(?=\/|$)/, SITE);
};
export function cleanContent(html) {
  return sanitizeHtml(html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, '').replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, ''), {
    allowedTags: ['p','h2','h3','h4','ul','ol','li','strong','em','a','blockquote','br','hr','img','figure','figcaption','table','thead','tbody','tr','th','td','code','pre','div','span'],
    allowedAttributes: { a: ['href','title','rel'], img: ['src','alt','width','height','loading','decoding'], th: ['scope'] },
    allowedSchemes: ['https','http','mailto','tel'],
    allowProtocolRelative: false,
    nonTextTags: ['script','style','textarea','option','title'],
    transformTags: {
      h1: 'h2',
      a: (tagName, attrs) => ({ tagName, attribs: { ...attrs, href: cleanUrl(attrs.href), rel: 'noopener noreferrer' } }),
      img: (tagName, attrs) => ({ tagName, attribs: { ...attrs, src: cleanUrl(attrs.src), alt: attrs.alt || '', loading: 'lazy', decoding: 'async' } }),
    },
  }).replaceAll('rentabilité garantie', 'objectifs de rentabilité définis ensemble').replaceAll('(LCP, FID, CLS)', '(LCP, INP, CLS)');
}
export function normalizeArticles(rows, overrides = {}) {
  const slugs = new Set();
  const ids = new Set();
  return rows.map(raw => {
    if (raw.status && raw.status !== 'published') throw new Error(`Un brouillon figure dans le catalogue public : ${raw.id}`);
    const o = overrides[String(raw.id)] || {};
    const title = plainText(o.title || raw.title || '');
    const slug = o.slug || raw.slug || slugify(title);
    if (!title || !raw.content || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error(`Article invalide : ${raw.id}`);
    if (slugs.has(slug) || ids.has(String(raw.id))) throw new Error(`Identifiant ou slug en double : ${slug}`);
    slugs.add(slug); ids.add(String(raw.id));
    const date = new Date(raw.date);
    if (!Number.isFinite(date.getTime())) throw new Error(`Date invalide : ${slug}`);
    const content = cleanContent(raw.content);
    const embeddedTitle = raw.content.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
    const embeddedDescription = raw.content.match(/<meta\s+name="description"\s+content="([^"]*)"/i)?.[1];
    return {
      id: String(raw.id), slug, title,
      seoTitle: plainText(o.seoTitle || raw.seoTitle || embeddedTitle || title),
      description: plainText(o.description || raw.description || embeddedDescription || raw.excerpt || '').replaceAll('rentabilité garantie', 'objectifs de rentabilité définis ensemble'),
      excerpt: plainText(raw.excerpt || '').replaceAll('rentabilité garantie', 'objectifs de rentabilité définis ensemble'),
      category: raw.category || 'Conseils', image: cleanUrl(raw.image || ''), imageAlt: raw.imageAlt || '', imageCaption: raw.imageCaption || '',
      date: date.toISOString(), modified: raw.modified || null,
      keyword: o.keyword || raw.keyword || '', intent: o.intent || raw.intent || '',
      status: 'published', content,
      readTime: `${Math.max(1, Math.ceil(plainText(content).split(/\s+/).length / 220))} min`,
    };
  }).sort((a,b) => b.date.localeCompare(a.date));
}
