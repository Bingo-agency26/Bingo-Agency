import { articles, articlePath } from './articles';
export const SITE = 'https://www.bingo-agency.fr';
const absolute = (src: string) => src.startsWith('/') ? SITE + src : src;
// Informations publiques et vérifiées uniquement : ni prix, ni avis. Horaires confirmés le 29/12/2026.
const organization = {'@type':'ProfessionalService','@id':SITE + '/#agence',name:'Bingo Agency',alternateName:'Bingo Agency Toulouse',url:SITE + '/',logo:SITE + '/uploads/bingo-agency-logo.png',image:SITE + '/uploads/bingo-agency-partage.png',
  description:'Agence de marketing à Toulouse : sites web, publicité Google, Facebook et Instagram, réseaux sociaux, référencement naturel et identité visuelle pour les artisans, commerçants et PME.',
  telephone:'+33668861053',email:'contact@bingo-agency.fr',founder:{'@type':'Person',name:'Hamza Abdelhaq'},
  address:{'@type':'PostalAddress',streetAddress:'6 place du Président Thomas Wilson',postalCode:'31000',addressLocality:'Toulouse',addressRegion:'Occitanie',addressCountry:'FR'},
  openingHoursSpecification:{'@type':'OpeningHoursSpecification',dayOfWeek:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],opens:'00:00',closes:'23:59'},
  areaServed:[{'@type':'City',name:'Toulouse'},{'@type':'AdministrativeArea',name:'Haute-Garonne'},{'@type':'Country',name:'France'}],
  sameAs:['https://www.instagram.com/bingoagencytoulouse/','https://www.facebook.com/profile.php?id=61587929317052','https://www.linkedin.com/company/bingo-agencyy','https://www.youtube.com/@BingoAgency-Toulouse','https://www.lafabriquedunet.fr/agences/agence/bingo-agency']};
const website = {'@type':'WebSite','@id':SITE + '/#site',url:SITE + '/',name:'Bingo Agency',inLanguage:'fr-FR',publisher:{'@id':SITE + '/#agence'}};
const breadcrumb = (items: [string, string][]) => ({'@type':'BreadcrumbList',itemListElement:items.map(([name, path], i) => ({'@type':'ListItem',position:i + 1,name,item:SITE + path}))});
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
  return {title:article?.seoTitle || page?.title || (path === '/admin/' ? 'Brouillons éditoriaux | Bingo Agency' : 'Page introuvable | Bingo Agency'), description:article?.description || page?.description || 'Bingo Agency', canonical:SITE + path, noindex, image:absolute(article?.image || '/uploads/bingo-agency-partage.png'), article,
    schema: article ? {'@context':'https://schema.org','@graph':[organization, breadcrumb([['Accueil','/'],['Blog','/blog/'],[article.title,path]]), {'@type':'BlogPosting',inLanguage:'fr-FR',headline:article.title,description:article.description,datePublished:article.date,...(article.modified ? {dateModified:article.modified} : {}),image:absolute(article.image),mainEntityOfPage:SITE + path,author:{'@id':SITE + '/#agence'},publisher:{'@id':SITE + '/#agence'}}]} : path === '/' || path === '/contact/' ? {'@context':'https://schema.org','@graph':[organization, website]} : null,
  };
}
