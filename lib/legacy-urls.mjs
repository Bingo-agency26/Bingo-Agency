const aliases = {
  'creation-de-site-internet-toulouse':'creation-site-internet-toulouse',
};
export function legacyDestination(hash) {
  const match=hash.match(/^#\/?(blog|services|pricing|contact|admin|confidentialite)(?:\/([a-z0-9-]+))?\/?$/);
  if (!match) return null;
  const [,section,slug]=match;
  if (slug && section !== 'blog') return null;
  return `/${section}/${slug ? `${aliases[slug] || slug}/` : ''}`;
}
