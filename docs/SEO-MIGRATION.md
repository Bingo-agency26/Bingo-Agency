# Migration SEO et circuit éditorial

## Architecture

Les pages publiques sont générées en HTML dans `dist` lors de `npm run build`, puis hydratées avec React. GitHub Pages sert chaque fichier `index.html` à une URL propre, y compris au rechargement. Le blog ne consulte plus Firestore pendant la navigation : les versions publiques proviennent exclusivement du catalogue relu `content/published.json` et des métadonnées `content/article-overrides.json`.

Les dix articles visibles sur le blog le 8 décembre 2026 sont conservés. Une lecture REST anonyme de Firestore a été refusée ; le navigateur public affiche les mêmes dix articles. Cela ne constitue pas un inventaire des documents privés de Firestore. Ne pas supprimer la base historique.

`prepare:content` assainit le HTML, retire les anciennes métadonnées incorporées dans le corps, conserve un seul H1 dans le gabarit et produit le catalogue utilisé par React et le pré-rendu. Il refuse les brouillons, les identifiants en double et les slugs invalides. Le sitemap et les métadonnées sont générés depuis les mêmes données. `/404.html` est une vraie page introuvable, sans redirection générale vers l’accueil.

Les anciennes routes `#/blog`, `#blog`, `#/services`, etc. sont transférées côté navigateur vers les nouvelles adresses. Une redirection HTTP 301 sur un fragment est impossible : le fragment n’est pas envoyé au serveur. Les anciens slugs qui ne correspondent à aucun article conservé aboutissent à une 404 ; ne pas inventer une correspondance éditoriale.

## Brouillons et validation

- `/admin/` est désormais un éditeur de brouillons, sans commande de publication ni écriture dans `articles`.
- Par défaut, les brouillons sont locaux au navigateur. Ils ne sont pas confidentiels vis-à-vis des autres utilisateurs de ce même profil. Les exporter en JSON pour les conserver et les transmettre à validation.
- Le mode partagé est désactivé (`VITE_CLOUD_DRAFTS_ENABLED=false`). Il utilise Firebase Authentication et une autorisation `editor: true` dans le jeton, ainsi qu’une collection distincte `articleDrafts`.
- Les règles `firestore.rules` sont une proposition à vérifier et déployer séparément dans le projet Firebase. Elles ne sont pas déployées par GitHub Pages. Vérifier les autres usages éventuels de la base avant de remplacer les règles existantes.
- Avant d’activer le mode partagé : activer le fournisseur email/mot de passe dans Firebase, configurer les comptes autorisés et le claim `editor` depuis un environnement administrateur, déployer les règles et tester les lectures/écritures anonymes, ordinaires et éditoriales.
- Aucun mot de passe partagé ne doit être ajouté au code. L’ancien mot de passe ne doit plus être réutilisé ailleurs.
- La publication nécessite une validation humaine explicite du texte, puis une modification contrôlée du catalogue public et un déploiement. Un enregistrement dans Firestore ne publie jamais un article.
- Aucune automatisation récurrente n’a été créée dans cette livraison.

## Vérification avant publication d’un texte

Vérifier faits, sources, chiffres, résultats clients, tarifs, intention et maillage. Renseigner un Title et une description distincts, un slug stable, un mot-clé principal et une intention. Comparer les nouvelles propositions aux articles publics ET aux brouillons partagés. Les contrôles automatiques signalent les mots-clés/titres/slugs identiques ; ils ne prouvent pas l’absence de cannibalisation sémantique.

Le registre `content/editorial-register.json` décrit les articles existants et les chevauchements repérés. Il doit accompagner toute évolution du catalogue. Ne pas remplacer un article existant par une seconde URL pour une simple actualisation. Conserver la date initiale et renseigner `modified` à la date réelle de mise à jour.

## Limites éditoriales conservées

Cette migration technique ne valide pas les affirmations historiques des articles. Ils contiennent notamment des statistiques sans source, des exemples clients non documentés et des tarifs SEO à confronter aux offres réelles. Des promesses explicites de ROI/rentabilité garantie ont été atténuées, mais une relecture complète demeure nécessaire. Les articles 3, 6, 44 et 15 se chevauchent ; les articles 1 et 33 aussi. Préparer une consolidation documentée plutôt que supprimer arbitrairement leurs contenus. Aucun nouveau résultat client ni tarif n’a été inventé.

## Contrôles

- `npm ci --ignore-scripts`
- `npm run build`
- `npm test`
- `npm run check:html`
- Servir `dist` avec un serveur de fichiers statiques ; tester les pages directement, la navigation, le rechargement, les anciens fragments et une adresse inexistante.
- Vérifier le blog et un article sur ordinateur et petit écran, ainsi que l’enregistrement puis la reprise d’un brouillon.
- Après déploiement : inspecter les URL dans Search Console, soumettre le sitemap et mesurer PageSpeed mobile/ordinateur. Un test local ne remplace pas les Core Web Vitals réels.

Le workflow de déploiement ne s’exécute que pour `main`. Les pull requests exécutent les contrôles sans publication. La branche de travail n’est pas un déploiement public.

## Photos originales pour les prochains articles

Chaque prochain article doit recevoir une photographie illustrative générée pour son sujet, avec une direction visuelle naturelle et documentaire. Varier les scènes et les compositions ; éviter les robots, les hologrammes, les fausses interfaces, les chiffres inventés à l’écran et les mises en scène de bureau génériques. Ne jamais présenter la scène générée comme les locaux de l’agence ou un vrai client.

Conserver le prompt, la provenance générée et le statut de validation dans le registre éditorial. Vérifier visuellement les mains, les objets, les écrans et le recadrage mobile. Préparer des versions WebP/AVIF adaptées aux tailles d’affichage, un nom de fichier descriptif, des dimensions réservées et un texte alternatif décrivant réellement la scène. L’image et son article passent ensemble à la validation humaine avant publication. Le premier exemple visuel a été livré séparément pour validation ; il ne remplace pas automatiquement une image existante.
