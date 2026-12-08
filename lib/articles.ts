import data from '../generated/articles.json';
export const articles = data;
export type Article = (typeof articles)[number];
export const articlePath = (article: Pick<Article, 'slug'>) => `/blog/${article.slug}/`;
export const findArticle = (slug: string) => articles.find(article => article.slug === slug);
export function imageVariants(src: string) {
  if (!src.startsWith('https://images.unsplash.com/')) return {};
  const sized = (width: number) => {
    const url = new URL(src);
    url.searchParams.set('auto', 'format'); url.searchParams.set('fit', 'crop');
    url.searchParams.set('q', '75'); url.searchParams.set('w', String(width));
    return url.toString();
  };
  return { src: sized(800), srcSet: [400, 800, 1200].map(w => `${sized(w)} ${w}w`).join(', ') };
}
export const articleDate = (date: string) => new Date(date).toLocaleDateString('fr-FR', {day:'numeric', month:'long', year:'numeric', timeZone:'Europe/Paris'});
