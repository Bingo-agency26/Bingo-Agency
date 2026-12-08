import { articles, articlePath } from './articles';
export const SITE = 'https://www.bingo-agency.fr';
export const staticMetadata = {
  '/': {title:'Bingo Agency | Agence de communication à Toulouse', description:'Création de sites web, campagnes publicitaires et communication digitale. Bingo Agency accompagne les entrepreneurs et PME à Toulouse et partout en France.'},
  '/services/': {title:'Sites web et publicité digitale | Bingo Agency Toulouse', description:'Découvrez les prestations de Bingo Agency : création de sites web, publicité digitale, réseaux sociaux et identité visuelle. Échangeons sur votre projet.'},
  '/pricing/': {title:'Tarifs et prestations de communication | Bingo Agency', description:'Consultez les offres de Bingo Agency pour votre publicité digitale, vos réseaux sociaux et votre communication. Demandez un devis adapté à vos besoins.'},
  '/blog/': {title:'Conseils SEO, sites web et publicité | Blog Bingo Agency', description:'Les conseils de Bingo Agency pour préparer votre site web, comprendre le référencement et améliorer votre acquisition de clients.'},
  '/contact/': {title:'Contact et demande de devis | Bingo Agency Toulouse', description:'Présentez votre projet de site web ou de communication à Bingo Agency. Une agence basée à Toulouse, disponible pour vous accompagner partout en France.'},
  '/confidentialite/': {title:'Mentions légales et confidentialité | Bingo Agency', description:'Informations légales et politique de confidentialité du site Bingo Agency.'},
};
export const normalizePath = (path: string) => path === '/' ? '/' : `${path.replace(/\/+$/, '')}/`;
export function metadata(path: string) {
  path = normalizePath(path);
  const article = articles.find(a => articlePath(a) === path);
  const page = staticMetadata[path as keyof typeof staticMetadata];
  const noindex = !article && !page;
  return {title:article?.seoTitle || page?.title || (path === '/admin/' ? 'Brouillons éditoriaux | Bingo Agency' : 'Page introuvable | Bingo Agency'), description:article?.description || page?.description || 'Bingo Agency', canonical:SITE + path, noindex, image:article?.image || '', article,
    schema: article ? {'@context':'https://schema.org','@type':'BlogPosting',headline:article.title,description:article.description,datePublished:article.date,...(article.modified ? {dateModified:article.modified} : {}),image:article.image,mainEntityOfPage:SITE + path,author:{'@type':'Organization',name:'Bingo Agency',url:SITE},publisher:{'@type':'Organization',name:'Bingo Agency',url:SITE}} : null,
  };
}
