---
title: "Affichage à l’impression"
description: "Masquez un élément à l’écran et choisissez son mode d’affichage sur papier."
---

# Affichage à l’impression

Les classes `print-{valeur}` qui règlent `display` masquent l’élément à l’écran (`display: none`). À l’impression, elles lui appliquent la valeur choisie. Utilisez-les pour ajouter au document imprimé l’adresse de la page, les coordonnées de l’entreprise ou une ligne de signature.

## Exemple

### Afficher un élément uniquement sur papier

À l’écran, les cadres contiennent des indications. Ouvrez l’aperçu avant impression avec `Ctrl`+`P` ou `Cmd`+`P`. Les indications portant `print-hidden` disparaissent. Les éléments portant `print-block`, `print-inline`, `print-flex` et `print-table` apparaissent.

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `print-visible` | À l’impression : `visibility: visible` | — |
| `print-hidden` | À l’impression : `display: none` | — |
| `print-invisible` | À l’impression : `visibility: hidden` | — |
| `print-only` | À l’écran : `display: none` | — |

Le guide de mise à jour répertorie les [anciens noms de classes et leurs remplacements](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions d’application](/fr/guide/utilities/conditions/) : aucun préfixe de largeur d’écran ou d’état.

Les classes et les variables sont extraites du CSS de la version distribuée et mises à jour avec lui.

## Utilisation

### Choisir un mode d’affichage

La valeur après `print-` correspond au `display` appliqué à l’impression : `print-block` pour un bloc, `print-inline` ou `print-inline-block` dans une ligne de texte, `print-flex` ou `print-inline-flex` pour un groupe d’éléments flexibles et `print-table` pour un tableau.

```html
<footer class="print-block">Document imprimé depuis le site example.com</footer>

<p>Adresse de la page<span class="print-inline"> : https://example.com/order/42</span></p>
```

### Masquer un élément à l’impression

Dans la même famille, `print-visible`, `print-invisible` et `print-visible-none` règlent `visibility` uniquement à l’impression. Voir [Visibilité à l’impression](/fr/utilities/print/display-visibility/).

```html
<nav class="print-hidden">Menu du site</nav>
```

## Limites

- Une classe telle que `print-block` masque toujours l’élément à l’écran. Elle ne permet pas de conserver un élément visible à l’écran tout en modifiant son `display` à l’impression.
- Pour retirer l’élément de la mise en page imprimée, utilisez `print-hidden`. Pour garder son emplacement vide, utilisez `print-invisible`.
- Un contenu masqué à l’écran par `display: none` est également masqué aux lecteurs d’écran.
- Cette famille ne prend pas en charge les préfixes de largeur d’écran ni d’état.

## Voir aussi

- [Visibilité à l’impression](/fr/utilities/print/display-visibility/)
- [Mode d’affichage d’un élément](/fr/utilities/layout/display/)
- [Saut avant un élément](/fr/utilities/layout-break/break-before/)
