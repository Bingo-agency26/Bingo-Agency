import React from 'react';
import { Link } from 'react-router-dom';
import { articles, findArticle } from '../lib/articles';
import { ArticleCard } from './ArticleCard';
// Articles mis en avant sur l'accueil : les plus utiles aux clients, puis les plus récents.
const featured = ['referencement-naturel-toulouse', 'agence-google-ads-toulouse', 'creation-site-internet-toulouse'].map(findArticle).filter(article => article !== undefined);
export function Blog() {
  return <section id="blog" className="py-20 bg-brand-gray"><div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold mb-10">Conseils marketing et communication</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">{[...featured, ...articles.filter(a => !featured.includes(a))].slice(0,3).map(article => <ArticleCard key={article.id} article={article} />)}</div>
    <Link to="/blog/" className="inline-flex mt-10 py-3 px-6 border-2 rounded-full font-bold">Explorer tous nos articles →</Link>
  </div></section>;
}
