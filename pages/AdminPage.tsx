import React, { useEffect, useState } from 'react';
import { articles } from '../lib/articles';
import { emptyDraft, draftPayload, validateDraft } from '../lib/editorial.mjs';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, getDocs, setDoc, doc } from 'firebase/firestore';

// Enable only after deploying and verifying the restrictive Firestore rules.
const cloudEnabled = import.meta.env.VITE_CLOUD_DRAFTS_ENABLED === 'true';
const storageKey = 'bingo-editorial-drafts-v1';
export function AdminPage() {
  const [draft,setDraft]=useState(emptyDraft);
  const [drafts,setDrafts]=useState<ReturnType<typeof emptyDraft>[]>([]);
  const [message,setMessage]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [editor,setEditor]=useState(false);
  const [busy,setBusy]=useState(false);
  useEffect(()=>{
    try { setDrafts(JSON.parse(localStorage.getItem(storageKey)||'[]')); } catch { setMessage('Le stockage local est indisponible. Vous pouvez exporter votre brouillon.'); }
    if (!cloudEnabled) return;
    return onAuthStateChanged(auth, async user=>{
      setEditor(false);
      if (!user) return;
      try { const token=await user.getIdTokenResult(); setEditor(token.claims.editor === true); }
      catch { setMessage('Impossible de vérifier les droits du compte.'); }
    });
  },[]);
  const review = validateDraft(draft,articles);
  const prepared = () => draftPayload({...draft,id:draft.id || crypto.randomUUID()});
  const saveLocal = () => {
    const next=prepared(); const list=[next,...drafts.filter(d=>d.id!==next.id)];
    try { localStorage.setItem(storageKey,JSON.stringify(list)); setDraft(next); setDrafts(list); setMessage('Brouillon enregistré uniquement sur cet appareil. Rien n’a été publié.'); }
    catch { setMessage('Enregistrement impossible sur cet appareil. Exportez le brouillon pour le conserver.'); }
  };
  const exportDraft = () => {
    const next=prepared(); const blob=new Blob([JSON.stringify(next,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download=`brouillon-${next.slug || 'article'}.json`; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const login = async (e:React.FormEvent) => {
    e.preventDefault(); setBusy(true);
    try { await signInWithEmailAndPassword(auth,email,password); setPassword(''); setMessage('Connexion établie. Les droits éditoriaux sont en cours de vérification.'); }
    catch { setMessage('Connexion impossible. Vérifiez le compte Firebase autorisé.'); }
    finally { setBusy(false); }
  };
  const saveCloud = async () => {
    if (!cloudEnabled || !editor || !auth.currentUser) return;
    setBusy(true);
    try { const next=prepared(); await setDoc(doc(db,'articleDrafts',next.id),{...next,updatedBy:auth.currentUser.uid}); setDraft(next); setMessage('Brouillon privé sauvegardé. Aucune publication.'); }
    catch { setMessage('Sauvegarde refusée. Vérifiez les règles Firebase ; votre texte reste dans l’éditeur.'); }
    finally { setBusy(false); }
  };
  const loadCloud = async () => {
    if (!editor) return;
    setBusy(true);
    try { const result=await getDocs(collection(db,'articleDrafts')); setDrafts(result.docs.map(d=>({...emptyDraft(),...d.data(),id:d.id}))); }
    catch { setMessage('Lecture des brouillons privés refusée.'); }
    finally { setBusy(false); }
  };
  return <div className="pt-36 pb-24 px-4 max-w-5xl mx-auto">
    <h1 className="text-3xl font-bold mb-4">Éditeur du blog</h1>
    <section className="mb-10 rounded-2xl bg-brand-dark text-white p-7">
      <h2 className="text-2xl font-bold">Créer ou modifier un article</h2>
      <p className="my-4">Dans « Nouveaux articles », créez votre article, ajoutez une photo et activez « Publier sur le site » avant d’enregistrer. Les dix premiers articles sont accessibles directement dans le menu.</p>
      <a href="https://app.pagescms.org/github/Bingo-agency26/Bingo-Agency/main" className="inline-block bg-white text-black rounded-full px-5 py-3 font-bold">Ouvrir Pages CMS</a>
    </section>
    <h2 className="text-2xl font-bold">Brouillons sur cet appareil</h2>
    <p className="mb-6">Préparez vos articles ici. L’enregistrement local reste sur cet appareil et peut être consulté par ses autres utilisateurs. Exportez une copie pour la transmettre à validation. Aucun bouton de cet éditeur ne publie sur le blog.</p>
    {cloudEnabled && <section className="p-6 border rounded-xl mb-6"><h2 className="text-xl font-bold mb-4">Espace partagé privé</h2>{!editor ? <form onSubmit={login} className="grid gap-3"><label>E-mail<input className="block border p-3 w-full" type="email" autoComplete="username" required value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Mot de passe<input className="block border p-3 w-full" type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} /></label><button disabled={busy} className="border p-3 rounded">Se connecter</button></form> : <div className="flex flex-wrap gap-3"><button disabled={busy} onClick={saveCloud} className="border p-3 rounded">Sauvegarder le brouillon privé</button><button disabled={busy} onClick={loadCloud} className="border p-3 rounded">Charger les brouillons partagés</button><button onClick={()=>signOut(auth)} className="border p-3 rounded">Se déconnecter</button></div>}</section>}
    <div className="grid gap-5 md:grid-cols-2">{[['title','Titre H1'],['slug','Slug'],['seoTitle','Title SEO'],['description','Meta description'],['keyword','Mot-clé principal'],['intent','Intention de recherche'],['image','URL de l’image'],['imageAlt','Description de l’image']].map(([key,label])=><label key={key} className="font-semibold">{label}<input className="mt-2 block w-full border rounded p-3 bg-white font-normal" value={draft[key]} onChange={e=>setDraft({...draft,[key]:e.target.value})} /></label>)}</div>
    <label className="block mt-6 font-semibold">Contenu de l’article<textarea className="block w-full mt-2 border rounded p-3 min-h-80 bg-white font-normal" value={draft.content} onChange={e=>setDraft({...draft,content:e.target.value})} /></label>
    <section className="my-6 p-5 border rounded"><h2 className="font-bold">Contrôles avant validation</h2><ul className="list-disc pl-5">{review.errors.map(e=><li key={e}>{e}</li>)}</ul>{!review.errors.length && <p>Les champs requis sont renseignés. Les faits, sources, liens et le rendu restent à vérifier.</p>}{!!review.conflicts.length && <p className="mt-3">Sujet ou mot-clé déjà présent : {review.conflicts.map(a=>a.title).join(' ; ')}. Privilégiez la mise à jour de l’article existant ou justifiez un angle distinct.</p>}</section>
    <div className="flex flex-wrap gap-3"><button onClick={saveLocal} className="bg-brand-dark text-white p-3 rounded">Enregistrer sur cet appareil</button><button onClick={exportDraft} className="border p-3 rounded">Exporter pour validation</button><button onClick={()=>{setDraft(emptyDraft());setMessage('');}} className="border p-3 rounded">Nouveau brouillon</button></div>
    <p role="status" className="my-4">{message}</p>
    {!!drafts.length && <section className="mt-8"><h2 className="text-xl font-bold">Brouillons disponibles</h2><ul>{drafts.map(d=><li key={d.id}><button className="underline py-3 text-left" onClick={()=>setDraft(d)}>{d.title || 'Sans titre'}</button></li>)}</ul></section>}
  </div>;
}
