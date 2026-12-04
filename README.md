# IARINARIVO DIGITAL HUB – Site vitrine

Site monopage en **Vue 3 + Vite**, trilingue (Malagasy par défaut, Français, English).

## Prérequis
- [Node.js](https://nodejs.org) 18 ou plus récent (inclut `npm`)

## Installation et lancement
```bash
npm install      # installe les dépendances
npm run dev      # lance le site en local → http://localhost:5173
```

Autres commandes :
```bash
npm run build    # génère la version de production dans /dist
npm run preview  # prévisualise cette version de production
```

## Où modifier quoi
| Besoin | Fichier |
|---|---|
| Textes et traductions | `src/i18n/mg.js`, `fr.js`, `en.js` |
| Téléphone, e-mail, WhatsApp, adresse | `src/config/site.js` → `CONTACT` |
| Liens Facebook / LinkedIn | `src/config/site.js` → `SOCIAL` (les icônes deviennent cliquables dès qu'une URL est renseignée) |
| Couleurs, typographie, mise en page | `src/assets/css/main.css` (variables en haut du fichier) |
| Logo et photographies | `src/assets/images/` |
| Sections de la page | `src/components/` |

## Structure
```
src/
├── App.vue               assemblage de la page
├── main.js               point d'entrée
├── components/           Header, Hero, About, Services, Contact, Footer, icônes
├── composables/useI18n.js  gestion de la langue (état partagé)
├── i18n/                 un fichier par langue
├── config/site.js        coordonnées et réseaux sociaux
├── assets/css, images/   styles et ressources
└── utils/scroll.js       défilement fluide
```

## Mise en ligne
Après `npm run build`, déposez le contenu du dossier `dist/` chez n'importe quel hébergeur statique (Netlify, Vercel, GitHub Pages, hébergement classique).
