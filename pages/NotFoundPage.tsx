import React from 'react';
import { Link } from 'react-router-dom';
export function NotFoundPage() { return <div className="pt-40 pb-24 px-6 max-w-3xl mx-auto"><h1 className="text-4xl font-bold mb-6">Page introuvable</h1><p>Cette adresse ne correspond à aucune page publiée.</p><Link className="inline-block underline py-4" to="/blog/">Consulter le blog</Link></div>; }
