# MiniBlog Explorer

Application React/Vite permettant de parcourir des articles, leurs commentaires et les profils d’auteurs fournis par JSONPlaceholder.

## Installation

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` : lance le serveur Vite
- `npm run build` : génère la version de production
- `npm run lint` : vérifie le code avec ESLint

## Routes

- `/` : accueil
- `/articles` : liste et recherche des articles
- `/articles/:id` : détail d’un article et commentaires
- `/auteurs` : liste des auteurs
- `/auteurs/:id` : profil et articles d’un auteur
- `/nouveau` : création d’un article
- `/favoris` : articles favoris persistés dans `localStorage`
- `*` : page 404
