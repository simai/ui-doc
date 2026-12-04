---
title: "Décalage du contour"
description: "Déplacez le contour de 1 à 4 pixels loin d'une bordure d'éléments."
---

# Décalage du contour

Les classes `outline-offset-{n}` définissent `outline-offset`, l'écart entre un bord d'élément et son contour. Utilisez un contour pour distinguer le contour de la bordure de remplissage ou de bordure, comme sur un bouton ciblé.

## Exemple

Comparez un contour `outline-2 outline-primary` sans décalage et avec des décalages `1` par `4`.

:::example {id="utilities/outline/outline-offset" label="outline-offset-1 … outline-offset-4"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `outline-offset-1` | `outline-offset: var(--sf-a1)` | — |
| `outline-offset-2` | `outline-offset: var(--sf-a2)` | — |
| `outline-offset-3` | `outline-offset: var(--sf-a3)` | — |
| `outline-offset-4` | `outline-offset: var(--sf-a4)` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Utilisation

| Classe | Décompensation à `1rem = 16px` |
| :--- | :--- |
| `outline-offset-1` | 1px |
| `outline-offset-2` | 2px |
| `outline-offset-3` | 3px |
| `outline-offset-4` | 4px |

Le décalage par défaut est 0, donc le contour touche la bordure.

```html
<a class="outline outline-2 outline-offset-2 outline-primary radius-ui" href="…">Lien</a>
```

## Limites

- Cette famille n'a pas de classes pour les décalages zéro ou négatif.
- Il n'y a pas de préfixe de viewport ou d'état. Définissez le décalage sur l'élément et modifiez la largeur ou la couleur du contour dans un état.

## Voir aussi

- [Épaisseur du contour](/fr/utilities/outline/outline-width/)
- [Couleur du contour](/fr/utilities/outline/outline-color/)
- [Anneau de sélection](/fr/utilities/outline/ring/)
