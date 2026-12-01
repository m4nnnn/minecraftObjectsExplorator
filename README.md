# Minecraft Object Explorer

Application web interactive permettant d'explorer, rechercher et filtrer l'ensemble des objets et blocs de **Minecraft (version 1.21.4)** à partir des données officielles de **PrismarineJS**.

## Fonctionnalités

- **Recherche instantanée :** Filtrage par nom affiché (`displayName`) ou identifiant (`minecraft:...`).
- **Filtres combinés :** Tri par taille de stack (`64`, `16`, non stackable `1`) et affichage rapide des favoris.
- **Gestion intelligente des icônes :** Chargement des textures depuis `minecraft-assets` avec bascule automatique entre les sprites d'items et les textures de blocs.
- **Système de favoris persistant :** Sauvegarde locale de l'inventaire favori via le `localStorage`.
- **Fiche détaillée & commande rapide :** Modale d'inspection affichant l'ID numérique, l'identifiant technique et un bouton pour copier la commande `/give @p ...` en un clic.

## Stack technique

- **Framework :** Vue.js 3 (Composition API, `<script setup>`)
- **Build tool :** Vite
- **Architecture :** Découpage en composants réutilisables et isolation de la logique métier/API dans un composable (`useMinecraftItems.js`)
- **Données & Assets :** API JSON distante [PrismarineJS / minecraft-data](https://github.com/PrismarineJS/minecraft-data) & [minecraft-assets](https://github.com/PrismarineJS/minecraft-assets)
- **Styles :** CSS3 moderne (Grid, Flexbox, variables CSS, thème sombre sans dépendances externes)

## Architecture du projet

```text
src/
├── assets/
│   └── main.css                # Styles globaux et thème
├── composables/
│   └── useMinecraftItems.js    # Appels fetch, gestion des favoris (localStorage) et fallback d'images
├── components/
│   ├── AppHeader.vue           # En-tête et compteurs dynamiques
│   ├── SearchControls.vue      # Barre de recherche et filtres
│   ├── ItemCard.vue            # Carte d'aperçu d'un objet
│   └── ItemModal.vue           # Modale de détails et copie de commande /give
├── App.vue                     # Composant racine
└── main.js                     # Point d'entrée