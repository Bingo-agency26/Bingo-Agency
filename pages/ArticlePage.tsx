import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { articles, findArticle, articlePath, articleDate, imageVariants } from '../lib/articles';
import { NotFoundPage } from './NotFoundPage';
export function ArticlePage() {
  const {slug} = useParams();
  const article = findArticle(slug || '');
  if (!article) return <NotFoundPage />;
  const related = articles.filter(a => a.id !== article.id && a.category === article.category).slice(0, 3);
  return <article className="pt-36 pb-20 px-4 mx-auto max-w-4xl">
    <nav aria-label="Fil d’Ariane" className="text-sm mb-8"><Link to="/">Accueil</Link> / <Link to="/blog/">Blog</Link></nav>
    <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">{article.title}</h1>
    <p className="text-gray-600 mb-6">Bingo Agency · <time dateTime={article.date}>{articleDate(article.date)}</time>{article.modified && articleDate(article.modified) !== articleDate(article.date) && <> · Mis à jour le <time dateTime={article.modified}>{articleDate(article.modified)}</time></>} · {article.readTime}</p>
    <figure className="mb-10"><img src={article.image} {...imageVariants(article.image)} sizes="(min-width:896px) 864px, 100vw" width="1200" height="675" alt={article.imageAlt} {...{fetchpriority:"high"}} className="w-full aspect-video object-cover rounded-2xl" />
    {article.imageCaption && <figcaption className="text-sm text-gray-600 mt-2">{article.imageCaption}</figcaption>}</figure>
    <div className="article-content prose md:prose-lg max-w-none" dangerouslySetInnerHTML={{__html:article.content}} />
    <aside className="mt-12 p-6 md:p-8 bg-brand-dark text-white rounded-2xl">
      <h2 className="text-2xl font-bold mb-4">Parlons de votre projet</h2>
      <p className="mb-6">Bingo Agency vous accompagne depuis Toulouse, partout en France. Définissons une prestation adaptée à vos besoins.</p>
      <Link to="/contact/" className="inline-flex min-h-11 items-center bg-white text-brand-dark font-bold px-6 py-3 rounded-full">Demander un devis</Link>
      <Link to="/services/" className="inline-flex min-h-11 items-center px-6 py-3 underline">Découvrir nos services</Link>
    </aside>
    {!!related.length && <nav aria-label="Articles associés" className="mt-10"><h2 className="text-2xl font-bold mb-4">À lire également</h2><ul className="space-y-4">{related.map(a => <li key={a.id}><Link className="underline" to={articlePath(a)}>{a.title}</Link></li>)}</ul></nav>}
  </article>;
}
