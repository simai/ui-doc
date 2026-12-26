---
title: "Extrémités des traits"
description: "Choisissez des extrémités droites, rondes ou carrées pour les tracés SVG ouverts."
---

# Extrémités des traits

Les classes `linecap-*` définissent `stroke-linecap`, la forme à chaque extrémité d'une ligne SVG ouverte. Utilisez `linecap-round` pour adoucir les icônes de ligne.

## Exemple

### Formes

Les lignes rouges marquent les points de rupture du chemin.

:::example {id="utilities/svg/svg-stroke-line-cap" label="Formes de capuchon à glissement"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `linecap-butt` | `stroke-linecap: butt` | — |
| `linecap-round` | `stroke-linecap: round` | — |
| `linecap-square` | `stroke-linecap: square` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez une forme

| Classe | Fin de ligne |
| :--- | :--- |
| `linecap-butt` | Couper le flush avec le paramètre de chemin (par défaut) |
| `linecap-round` | Arrondi et prolonge la moitié de la largeur du trait au-delà du point final |
| `linecap-square` | Placer et étendre la moitié de la largeur du trait au-delà du point final |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

La propriété est héritée. Appliquez la classe sur `<svg>` pour affecter chaque ligne à l'intérieur.

## Limites

- Les capuchons sont visibles uniquement sur des lignes ouvertes. Les chemins fermés n'ont pas de buts.
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Jointures des traits](/fr/utilities/svg/svg-stroke-line-join/)
- [Épaisseur du trait](/fr/utilities/svg/svg-stroke-width/)
