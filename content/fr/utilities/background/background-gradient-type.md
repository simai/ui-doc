---
title: "Type de dégradé"
description: "Dessiner un gradient de fond à deux ou trois arrêts : linéaire par direction ou angle, radial ou conique."
---

# Type de dégradé

`bg-gradient-to-*` et `gr-*` dessinent un gradient de fond à partir des couleurs définies avec `from-*`, `via-*`, `to-*` ou `gr1-*`, `gr2-*`, `gr3-*`. Utilisez `bg-gradient-to-*` pour un gradient linéaire directionnel. Utilisez `gr-*` pour un gradient linéaire, radial ou conique angle. `bg-none` supprime l'image de fond.

## Exemple

### Direction

Dégradé linéaire de `from-primary` à `to-tertiary` dans huit directions.

:::example {id="utilities/background/background-gradient-type" label="bg-gradient-to-*"}
:::

### Type de dégradé et nombre de points d’arrêt

Ces échantillons utilisent `gr1-primary gr2-tertiary gr3-warning`. Les classes se terminant dans `-2` utilisent les deux premiers arrêts et `-3` utilise les trois.

:::example {id="utilities/background/background-gradient-type-kinds" label="gr-line, gr-radial et gr-conic"}
:::

### Angle

`gr-line-*` utilise l'angle dans `--sf-gradient--angle`, par défaut à `90deg` de gauche à droite.

:::example {id="utilities/background/background-gradient-type-angle" label="--sf-gradient--angle"}
:::

### Largeur de la fenêtre

Les classes de point de rupture s'appliquent à leur largeur et au-dessus. Redimensionner la fenêtre pour voir le dégradé passer de linéaire à radial à `md` et à conique à `xl`.

:::example {id="utilities/background/background-gradient-type-responsive" label="Type de dégradé selon la largeur de la fenêtre"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-none` | `background-image: none` | — |
| `bg-gradient-to-t` | `background-image: linear-gradient(to top in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tr` | `background-image: linear-gradient(to top right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-r` | `background-image: linear-gradient(to right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-br` | `background-image: linear-gradient(to bottom right in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-b` | `background-image: linear-gradient(to bottom in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-bl` | `background-image: linear-gradient(to bottom left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-l` | `background-image: linear-gradient(to left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |
| `bg-gradient-to-tl` | `background-image: linear-gradient(to top left in oklab, var(--sf-gradient--color-1), var(--sf-gradient--color-2, var(--sf-gradient--color-3, var(--sf-gradient--color-1))), var(--sf-gradient--color-3, var(--sf-gradient--color-2, var(--sf-gradient--color-1))))` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:gr-line-2`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-gradient--color-1` | Définie par le thème |
| `--sf-gradient--color-2` | Définie par le thème |
| `--sf-gradient--color-3` | Définie par le thème |
| `--sf-gradient--angle` | `90deg` |

## Utilisation

### Choisir un utilitaire

| Classes | Gradient |
| :--- | :--- |
| `bg-gradient-to-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Ligne vers un côté ou un coin |
| `gr-line-2`, `gr-line-3` | Linéaire à l'angle défini par `--sf-gradient--angle` |
| `gr-radial-2`, `gr-radial-3` | Du centre vers les bords |
| `gr-conic-2`, `gr-conic-3` | Dans le centre |
| `bg-none` | Enlever l'image d'arrière-plan |

`bg-gradient-to-*` remplit les stops manquants et fonctionne avec deux ou trois couleurs. Pour `gr-*`, le numéro dans le nom de classe donne le compte d'arrêt.

```html
<div class="bg-gradient-to-br from-primary via-tertiary to-warning h-f0"></div>
<div class="gr-radial-2 gr1-primary-container gr2-surface-page h-f0"></div>
```

### Angle personnalisé

Définissez l'angle pour `gr-line-*` avec une variable dans le projet CSS :

```css
.hero {
  --sf-gradient--angle: 135deg;
}
```

## Limites

- Un gradient nécessite une couleur de départ (`from-*` ou `gr1-*` ).
- Les préfixes de point de rupture sont disponibles uniquement pour `gr-*`. Les classes `bg-gradient-to-*` et `bg-none` n'en ont pas.
- Les classes de gradients définissent `background-image`, remplaçant toute image de fond sur le même élément.

## Voir aussi

- [Points d’arrêt du dégradé](/fr/utilities/background/background-gradient-stops/)
- [Dégradé de fond](/fr/utilities/background/background-gradient-background/)
- [Zone de peinture de l’arrière-plan](/fr/utilities/background/background-clip/)
