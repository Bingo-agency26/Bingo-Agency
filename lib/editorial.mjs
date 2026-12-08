export const emptyDraft = () => ({ id:'', title:'', slug:'', seoTitle:'', description:'', keyword:'', intent:'', content:'', image:'', imageAlt:'', category:'Conseils', status:'draft', updatedAt:'' });
export function validateDraft(draft, published = []) {
  const errors = [];
  if (!draft.title.trim()) errors.push('Ajoutez un titre.');
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.slug)) errors.push('Le slug doit contenir des mots séparés par des tirets, sans accents.');
  if (!draft.seoTitle.trim() || !draft.description.trim()) errors.push('Renseignez le Title et la description.');
  if (!draft.keyword.trim() || !draft.intent.trim()) errors.push('Précisez le mot-clé principal et l’intention.');
  if (!draft.content.trim()) errors.push('Ajoutez le contenu.');
  const normal = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();
  const conflicts = published.filter(a => a.slug === draft.slug || normal(a.title) === normal(draft.title) || (a.keyword && normal(a.keyword) === normal(draft.keyword)));
  return { errors, conflicts };
}
export function draftPayload(draft) {
  const keys = Object.keys(emptyDraft());
  const clean = Object.fromEntries(keys.map(key => [key, typeof draft[key] === 'string' ? draft[key] : '']));
  return { ...clean, status:'draft', updatedAt:new Date().toISOString() };
}
