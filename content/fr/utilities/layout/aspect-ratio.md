---
title: "Rapport largeur/hauteur"
description: "Maintenir un rapport largeur/hauteur fixe, tel qu'un carré ou 16:9."
---

# Rapport largeur/hauteur

Les classes `aspect-{width}x{height}` définissent `aspect-ratio` de sorte que le navigateur calcule une dimension de l'autre. Utilisez-les pour les images, vidéos, cartes et places qui devraient conserver leur forme à n'importe quelle largeur disponible.

## Exemple

### Rapports carré et paysage

Tous les échantillons ont la même largeur. Seule la classe détermine la hauteur. L'étiquette ci-dessus identifie la classe.

:::example {id="utilities/layout/aspect-ratio" label="Ratio"}
:::

### Rapport largeur/hauteur selon la largeur de la fenêtre

Un préfixe de viewport s'applique à la largeur spécifiée et au-dessus. Redimensionner le viewport : la région est carrée en dessous de `sm` et 16:9 de `sm` vers le haut.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1 et sm:aspect-16x9"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:aspect-1x1`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Définir une dimension et calculer l'autre

Définissez la largeur, par exemple avec `w-full` et laissez la hauteur automatique afin que le navigateur puisse le calculer. Pour les images et les vidéos, ajoutez [`object-cover`](/fr/utilities/objects/object-fit/) pour remplir la zone sans distorsion.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="Avatar">
<video class="w-full aspect-16x9" controls></video>
```

### Choisissez un rapport d'aspect

- `aspect-1x1` pour les avatars, les icônes et les tuiles de catalogue.
- `aspect-4x3` et `aspect-3x2` pour les photos de paysage.
- `aspect-16x9` pour les vidéos et les couvertures.
- `aspect-21x9` pour les bandes et bandes larges.
- `aspect-3x4` pour les portraits et les couvertures de livres.
- `aspect-auto` pour supprimer un rapport, par exemple sur un écran étroit.

Les rapports correspondent à ceux des images. L'héritage `aspect-1x2`, `aspect-2x1`, `aspect-2x3`, `aspect-3x1`, `aspect-4x1` et `aspect-9x16` travaillent jusqu'en 2027-01-01.

### Différents rapports à différentes largeurs de fenêtre

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## Limites

- Si la largeur et la hauteur sont définies, le rapport n'a aucun effet. `aspect-ratio` ne calcule qu'une dimension automatique.
- Le contenu plus haut que la hauteur calculée étire l'élément. Pour préserver le rapport, ajouter [`overflow-hidden`](/fr/utilities/layout/overflow/) ou [`min-h-0`](/fr/utilities/sizes/min-height/).
- Les utilitaires offrent un ensemble fixe de ratios. Définir `aspect-ratio` dans le projet CSS pour un autre ratio.

## Voir aussi

- [Ajustement du contenu remplacé](/fr/utilities/objects/object-fit/)
- [Largeur](/fr/utilities/sizes/width/)
- [Hauteur](/fr/utilities/sizes/height/)
