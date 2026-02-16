# Splitstream

Template web immersif basé sur un système de **double défilement inversé**. Deux colonnes d'images se déplacent en sens opposé — l'une monte, l'autre descend — créant un scroll infini captivant.

## Cas d'usage

- Portfolios de photographes
- Lookbooks de mode
- Vitrines visuelles et galeries artistiques
- Pages d'accueil immersives

## Stack technique

- **Nuxt 4** (Vue 3, Composition API)
- **TypeScript**
- **CSS pur** (aucune dépendance externe pour l'effet de scroll)
- Police **Outfit** via Google Fonts

## Structure du projet

```
app/
├── app.vue                          # Point d'entrée
├── pages/
│   └── index.vue                    # Page principale
├── components/
│   ├── InfiniteScrollGallery.vue    # Orchestrateur principal
│   ├── ScrollColumn.vue             # Colonne d'images avec scroll infini
│   ├── CenterDivider.vue            # Séparateur central + indicateur
│   └── EdgeFade.vue                 # Dégradés haut/bas
├── composables/
│   └── useInfiniteScroll.ts         # Logique de scroll (state, events, animation)
├── data/
│   └── gallery-images.ts            # Données images + constantes
└── assets/
    └── css/
        └── global.css               # Reset + font Outfit
```

## Installation et lancement

```bash
npm install
npm run dev
```

Le serveur de développement démarre sur `http://localhost:3000`.

Pour la production :

```bash
npm run build
npm run preview
```

## Architecture

### Composable `useInfiniteScroll`

Gère l'ensemble de la logique de défilement :
- **État réactif** : `scrollOffset` (ref Vue)
- **Événements** : wheel (molette), touch (mobile) avec inertie et décélération
- **Calcul des items visibles** : arithmétique modulaire pour un bouclage sans saut
- **Progression** : computed (0→1) pour l'indicateur central

### Composants

- **InfiniteScrollGallery** : orchestre les colonnes, le divider et les fades
- **ScrollColumn** : affiche les cards positionnées en absolute avec `transform: translateY`
- **CenterDivider** : texte vertical "SCROLL", barre de progression avec curseur gradient rose
- **EdgeFade** : dégradés `#08080f → transparent` en haut et en bas

## Effet de scroll infini

L'effet repose sur l'arithmétique modulaire : le décalage de scroll est normalisé via `((offset % totalHeight) + totalHeight * N) % totalHeight`, ce qui garantit une boucle continue sans rupture visuelle. Les items sont positionnés dynamiquement en fonction de ce décalage, avec un nombre suffisant d'éléments rendus pour couvrir la fenêtre visible plus une marge.
