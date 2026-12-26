---
title: "Sauts à l’intérieur d’un élément"
description: "Permet ou empêche un élément de se diviser entre des colonnes ou des pages."
---

# Sauts à l’intérieur d’un élément

Les classes `break-inside-*` définissent `break-inside` pour permettre ou éviter de diviser un élément entre des colonnes ou des pages. Utilisez-les pour conserver les cartes, les tables et les figures ensemble dans un bloc multicolonne ( [`layout-col-*`](/fr/utilities/layout-break/column/) ) ou dans l'impression.

## Exemple

### Éviter de couper une carte

Sans classe, la carte haute 2 se divise en colonnes. Avec `break-inside-avoid` ou `break-inside-avoid-column`, elle se déplace vers la colonne suivante en une seule pièce.

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid et break-inside-avoid-column"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:break-inside-auto`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez une valeur

- `break-inside-avoid` maintient l'élément ensemble sur les colonnes et les pages.
- `break-inside-avoid-column` évite les ruptures de colonnes à l'intérieur de l'élément. Une rupture de page imprimée peut toujours le diviser.
- `break-inside-avoid-page` évite les ruptures de page à l'intérieur de l'élément lors de l'impression. Une rupture de colonne peut toujours le diviser.
- `break-inside-auto` permet au navigateur de décider, tout comme il fait sans une classe.

### Cartes dans les colonnes

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">Carte 1</article>
  <article class="break-inside-avoid">Carte 2</article>
  <article class="break-inside-avoid">Carte 3</article>
</div>
```

### Imprimez un tableau

```html
<table class="break-inside-avoid-page">
  <!-- lignes de tableauau -->
</table>
```

## Limites

- Ces classes ne s'appliquent qu'à l'intérieur d'un bloc multicolonne ou dans l'impression.
- Le navigateur peut encore diviser un élément qui est plus haut que la colonne ou la page.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Saut avant un élément](/fr/utilities/layout-break/break-before/)
- [Saut après un élément](/fr/utilities/layout-break/break-after/)
- [Colonnes](/fr/utilities/layout-break/column/)
