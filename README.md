# Bingo Agency

Agence digitale moderne spécialisée dans la création de sites web et applications.

## Déploiement Live

**URL:** https://bingo-agency26.github.io/Bingo-Agency/

Site déployé automatiquement via GitHub Actions.

## Améliorations UX Récentes

- ✅ Espacement Hero optimisé (pt-56 mobile / pt-64 desktop)
- ✅ Bouton "Audit Gratuit" header agrandi (py-3 px-6)
- ✅ Badge Social Media décollé (mb-10)
- ✅ Logo footer intégré

## Technologies

- React + TypeScript
- Vite
- TailwindCSS
- Lucide Icons
- GitHub Pages

## Développement Local

**Prérequis:** Node.js 20+

```bash
# Installation
npm install

# Configuration API
echo "GEMINI_API_KEY=votre_cle" > .env.local

# Lancement dev
npm run dev

# Build production
npm run build
```

## Structure

```
Bingo-Agency/
├── components/     # Composants React
├── public/        # Assets statiques
├── constants.ts   # Config & données
└── App.tsx        # Application principale
```

---

**Bingo Agency © 2026** | Toulouse, France


## SEO et publication

Le site génère des pages HTML individuelles à chaque compilation. Voir [le guide de migration et de publication](docs/SEO-MIGRATION.md) pour les brouillons, Firebase, les URL et les vérifications. Aucune sauvegarde de brouillon ne déclenche de publication.
