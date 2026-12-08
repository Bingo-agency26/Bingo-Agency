import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metadata } from '../lib/seo';
export function Seo() {
  const {pathname} = useLocation();
  useEffect(() => {
    const m = metadata(pathname);
    const set = (selector: string, tag: string, attrs: Record<string,string>) => {
      const node = document.head.querySelector(selector) || document.head.appendChild(document.createElement(tag));
      Object.entries(attrs).forEach(([key,value]) => node.setAttribute(key,value));
    };
    set('meta[name="description"]','meta',{name:'description',content:m.description});
    set('meta[name="robots"]','meta',{name:'robots',content:m.noindex?'noindex,follow':'index,follow'});
    set('link[rel="canonical"]','link',{rel:'canonical',href:m.canonical});
    for (const [name,value] of Object.entries({'og:title':m.title,'og:description':m.description,'og:url':m.canonical,'og:type':m.article?'article':'website','og:image':m.image})) set(`meta[property="${name}"]`,'meta',{property:name,content:value});
    document.getElementById('article-schema')?.remove();
    if(m.schema) { const script = document.createElement('script'); script.id='article-schema'; script.type='application/ld+json'; script.textContent=JSON.stringify(m.schema); document.head.append(script); }
  },[pathname]);
  return null;
}
