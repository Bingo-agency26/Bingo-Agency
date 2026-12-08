import React from 'react';
import { articles } from '../lib/articles';
import { ArticleCard } from '../components/ArticleCard';
export function BlogPage() {
  return <div className="bg-brand-gray min-h-screen pt-36 pb-24"><div className="container mx-auto px-4">
    <header className="max-w-3xl mb-12"><h1 className="text-4xl md:text-6xl font-black mb-6">Conseils marketing et création de sites web</h1>
      <p className="text-lg text-gray-700">Des ressources pour comprendre votre visibilité en ligne et préparer vos projets de communication.</p></header>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">{articles.map(article => <ArticleCard key={article.id} article={article} />)}</div>
  </div></div>;
}
