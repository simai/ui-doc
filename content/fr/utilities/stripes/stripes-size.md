---
title: "Taille des rayures"
description: "Définissez l'espacement entre les bandes d'arrière-plan de 2 à 5 pixels."
---

# Taille des rayures

Les classes `stripe-size-{n}` définissent l'intervalle de répétition pour [les profils à bandes](/fr/utilities/stripes/stripes/), mesuré d'une ligne à l'autre. Chaque ligne reste 1px large. Utilisez un espacement plus large pour une grille proéminente et un espacement plus étroit pour une texture dense.

## Exemple

### Échelle

Chaque échantillon énumère sa classe d'espacement en dessous. Les classes `stripe-1 stripe-primary` définissent le motif et la couleur.

:::example {id="utilities/stripes/stripes-size" label="stripe-size-1 … stripe-size-4"}
:::

### Largeur de la fenêtre

Un préfixe de viewport applique la classe au point de rupture spécifié et au-dessus. Redimensionne l'aperçu : l'espacement de la grille augmente à `md`.

:::example {id="utilities/stripes/stripes-size-responsive" label="L'espacement des bandes responsives"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `stripe-size-1` | `--sf-stripe--size: var(--sf-space-1/4)` | — |
| `stripe-size-2` | `--sf-stripe--size: var(--sf-space-1/3)` | — |
| `stripe-size-3` | `--sf-stripe--size: var(--sf-space-1/2)` | — |
| `stripe-size-4` | `--sf-stripe--size: var(--sf-space-1)` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:stripe-size-1`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-space-1/4` | `0.25rem; from breakpoint lg: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; from breakpoint lg: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; from breakpoint lg: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); from breakpoint lg: var(--sf-b6)` |

Échappez la barre oblique dans le nom de la variable CSS: `var(--sf-space-1\/4)`.

## Utilisation

| Classe | Espacement à `1rem = 16px` |
| :--- | :--- |
| `stripe-size-1` | 2px |
| `stripe-size-2` | 3px |
| `stripe-size-3` | 4px |
| `stripe-size-4` | 5px |

L'espacement utilise `rem` et croît avec la taille de la police racine. La classe définit `--sf-stripe--size`.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0"></div>
```

## Limites

- Sans classe d'espacement, l'intervalle de répétition est égal à la largeur de la ligne 1px et les rayures se fondent dans un remplissage solide.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Rayures](/fr/utilities/stripes/stripes/)
- [Couleur des rayures](/fr/utilities/stripes/stripes-color/)
