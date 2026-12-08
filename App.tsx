import React, { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CookieBanner } from './components/CookieBanner';
import { Legal, LegalContent } from './components/Legal';
import { Seo } from './components/Seo';
import { HomePage } from './pages/HomePage';
import { BlogPage } from './pages/BlogPage';
import { ArticlePage } from './pages/ArticlePage';
import { ServicesPage } from './pages/ServicesPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
const AdminPage = lazy(() => import('./pages/AdminPage').then(m => ({default:m.AdminPage})));
function AdminRoute() {
  const [mounted,setMounted]=useState(false);
  useEffect(()=>setMounted(true),[]);
  return mounted ? <Suspense fallback={<p className="pt-40 px-6">Chargement de l’éditeur…</p>}><AdminPage /></Suspense> : <p className="pt-40 px-6">Chargement de l’éditeur…</p>;
}
export function SiteApp() {
  const [isLegalOpen,setIsLegalOpen]=useState(false);
  const location=useLocation();
  useEffect(()=>{ if(location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView(); else window.scrollTo(0,0); },[location.pathname,location.hash]);
  return <><Seo /><a className="skip-link" href="#contenu">Aller au contenu</a><Header /><main id="contenu"><Routes>
    <Route path="/" element={<HomePage />} /><Route path="/services" element={<ServicesPage />} />
    <Route path="/pricing" element={<PricingPage />} /><Route path="/blog" element={<BlogPage />} />
    <Route path="/blog/:slug" element={<ArticlePage />} /><Route path="/contact" element={<ContactPage />} />
    <Route path="/confidentialite" element={<div className="mx-auto max-w-4xl pt-32 px-4"><LegalContent page /></div>} />
    <Route path="/admin" element={<AdminRoute />} /><Route path="*" element={<NotFoundPage />} />
  </Routes></main><Footer onOpenLegal={()=>setIsLegalOpen(true)} /><CookieBanner /><Legal isOpen={isLegalOpen} onClose={()=>setIsLegalOpen(false)} /></>;
}
export default function App() { return <BrowserRouter><SiteApp /></BrowserRouter>; }
