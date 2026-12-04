---
title: "Visibilité à l’impression"
description: "Rendez un élément visible ou invisible à l’impression sans modifier son affichage à l’écran."
---

# Visibilité à l’impression

Les classes `print-invisible` et `print-visible` règlent la propriété `visibility` uniquement à l’impression. Utilisez-les pour masquer un menu, un bouton ou une note sur papier tout en conservant l’espace occupé.

## Exemple

### Masquer un élément en conservant sa place

À l’écran, tous les éléments sont visibles. Ouvrez l’aperçu avant impression avec `Ctrl`+`P` ou `Cmd`+`P`. L’élément 2, qui porte `print-invisible`, disparaît et laisse un espace vide. Dans le second exemple, le cadre portant `print-invisible` disparaît avec son contenu, à l’exception du descendant portant `print-visible`.

:::example {id="utilities/print/display-visibility" label="print-invisible et print-visible"}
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

### Masquer un élément sur papier

`print-hidden` retire l’élément et ses descendants de la mise en page imprimée. `print-visible-none` est un autre nom de `print-invisible` : les deux classes ont le même effet.

```html
<header>
  <nav class="print-hidden">Menu du site</nav>
</header>
```

### Afficher un descendant d’un bloc invisible

Appliquez `print-visible` à un descendant du bloc portant `print-invisible` pour que lui seul reste visible sur papier.

```html
<aside class="print-invisible">
  <p>Note pour la lecture à l’écran</p>
  <p class="print-visible">Coordonnées pour le document imprimé</p>
</aside>
```

## Limites

- Un élément invisible occupe toujours sa place dans la page. Les classes qui modifient `display`, telles que `print-block`, masquent l’élément à l’écran. Voir [Affichage à l’impression](/fr/utilities/print/display-print/).
- Cette famille ne prend pas en charge les préfixes de largeur d’écran ni d’état.

## Voir aussi

- [Affichage à l’impression](/fr/utilities/print/display-print/)
- [Visibilité d’un élément](/fr/utilities/layout/visibility/)
