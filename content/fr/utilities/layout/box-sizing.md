---
title: "Calcul des dimensions d’une boîte"
description: "Déterminez si la largeur et la hauteur incluent les marges intérieures et la bordure."
---

# Calcul des dimensions d’une boîte

`box-border` et `box-content` sont les ensembles `box-sizing`. Le espacement intérieur et les bordures s'adaptent soit à l'intérieur des dimensions spécifiées soit à l'intérieur. Utilisez ces classes pour tailler la zone de contenu avec précision ou restaurer le calibrage habituel Framework.

## Exemple

Les deux échantillons ont la même largeur, la même hauteur, le même espacement intérieur et la même bordure. Le contour en tiret marque la taille spécifiée. L'étiquette au-dessus de chaque échantillon identifie sa classe.

:::example {id="utilities/layout/box-sizing" label="box-border et box-content"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `box-border` | `box-sizing: border-box` | — |
| `box-content` | `box-sizing: content-box` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Taille par défaut

Les styles de base Framework définissent `box-sizing: border-box` sur tous les éléments et leurs pseudo-éléments `::before` et `::after`. La largeur et la hauteur spécifiées incluent déjà la marge intérieure et la bordure. Utilisez `box-border` pour restaurer ce comportement après un surchargement en cascade, par exemple à l'intérieur d'un widget tiers.

### Taille de la zone de contenu

Avec `box-content`, la largeur et la hauteur ne s'appliquent qu'au contenu. Le espacement intérieur et les bords augmentent les dimensions extérieures au-delà de la taille spécifiée. Utilisez-le lorsque le contenu lui-même, comme une toile ou une image encadrée, nécessite des dimensions exactes.

```html
<div class="box-content w-f2 h-e6 p-3 border-8 border-primary">
  Le contenu occupe exactement w-f2 × h-e6
</div>
```

## Limites

- Cette famille n'a pas de préfixes de viewport ou d'état. La classe s'applique à chaque largeur de viewport.
- L'application de `box-content` et `w-full` sur le même élément le rend plus large que son parent par la largeur de sa bordure et de son espacement intérieur.

## Voir aussi

- [Largeur](/fr/utilities/sizes/width/)
- [Hauteur](/fr/utilities/sizes/height/)
- [Marge intérieure](/fr/utilities/indents/padding/)
