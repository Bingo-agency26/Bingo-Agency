import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../lib/articles';
import { ArticleCard } from './ArticleCard';
export function Blog() {
  return <section id="blog" className="py-20 bg-brand-gray"><div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold mb-10">Conseils marketing et communication</h2>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">{articles.slice(0,3).map(article => <ArticleCard key={article.id} article={article} />)}</div>
    <Link to="/blog/" className="inline-flex mt-10 py-3 px-6 border-2 rounded-full font-bold">Explorer tous nos articles →</Link>
  </div></section>;
}
