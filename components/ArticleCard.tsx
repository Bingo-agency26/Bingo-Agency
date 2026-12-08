import React from 'react';
import { Link } from 'react-router-dom';
import { Article, articlePath, articleDate, imageVariants } from '../lib/articles';
export function ArticleCard({ article }: { article: Article }) {
  return <article className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 flex flex-col">
    <img src={article.image} {...imageVariants(article.image)} sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" alt={article.imageAlt} width="800" height="450" loading="lazy" decoding="async" className="w-full aspect-video object-cover" />
    <div className="p-6 flex flex-col grow">
      <p className="text-sm text-gray-600 mb-3"><time dateTime={article.date}>{articleDate(article.date)}</time> · {article.readTime}</p>
      <h2 className="text-xl font-bold mb-3"><Link className="hover:underline" to={articlePath(article)}>{article.title}</Link></h2>
      <p className="text-gray-600 mb-6 line-clamp-3">{article.excerpt}</p>
      <Link to={articlePath(article)} className="mt-auto inline-flex items-center min-h-11 font-bold text-[#B83200]" aria-label={`Lire : ${article.title}`}>Lire l’article →</Link>
    </div>
  </article>;
}
