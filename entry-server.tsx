import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { SiteApp } from './App';
import { metadata, staticMetadata } from './lib/seo';
import { articles, articlePath } from './lib/articles';
export const paths = [...Object.keys(staticMetadata), ...articles.map(articlePath), '/admin/'];
export const getMetadata = metadata;
export const render = (path: string) => renderToString(<StaticRouter location={path}><SiteApp /></StaticRouter>);
