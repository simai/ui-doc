---
title: "Alignement du contenu sur l’axe principal"
description: "Alignez les éléments flex ou les colonnes de grille au début, au centre ou à la fin, ou distribuez de l'espace libre entre eux."
---

# Alignement du contenu sur l’axe principal

Les classes `justify-*` définissent `justify-content`, qui positionne des éléments flexibles le long de l'axe principal et distribue l'espace libre entre eux. Dans une grille, ils positionnent des colonnes lorsque les colonnes sont plus étroites que le conteneur. Utilisez-les pour les barres d'outils, les en-têtes et la navigation.

## Exemple

### Valeurs

Le contenant flexible a trois éléments. L'étiquette ci-dessus montre la classe du contenant.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content" label="justify-start … justify-evenly"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. Les éléments sont centrés sur des écrans étroits et étalés sur les bords de `md` vers le haut.

:::example {id="utilities/grid-and-flexbox-utilities/justify-content-responsive" label="justify-center md:justify-between"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `content-main-start` | `justify-content: flex-start` | — |
| `content-main-end` | `justify-content: flex-end` | — |
| `content-main-center` | `justify-content: center` | — |
| `content-main-between` | `justify-content: space-between` | — |
| `content-main-around` | `justify-content: space-around` | — |
| `content-main-evenly` | `justify-content: space-evenly` | — |

Pour les noms de classe précédents dans ce module et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:justify-start`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `justify-start`, `justify-center` et `justify-end` éléments de groupe au début, au centre ou à la fin.
- `justify-between` met les éléments extérieurs aux bords et distribue l'espace libre également entre les éléments.
- `justify-around` laisse un espace égal de chaque côté de chaque élément. Chaque espace extérieur est la moitié de l'espace entre les éléments.
- `justify-evenly` fait les écarts entre les éléments et sur les deux bords égale.

### En-tête avec logo à gauche et menu à droite

```html
<header class="flex justify-between items-cross-center">
  <a href="/">Logo</a>
  <nav>Menu</nav>
</header>
```

L'axe principal suit la direction flex. Avec [`flex-col`](/fr/utilities/flex/flex-direction/), ces classes alignent les éléments verticalement. Utilisez [`items-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-items/) pour aligner le long de l'autre axe, ou [`start-start` jusqu'à `end-end`](/fr/utilities/grid-and-flexbox-utilities/flex-align/) pour les deux axes à la fois.

### Alias

Chaque classe a un alias équivalent: `content-main-start`, `content-main-center`, `content-main-end`, `content-main-between`, `content-main-around` et `content-main-evenly`. Utilisez `justify-*` dans le balisage.

## Limites

- Ces classes ne distribuent que l'espace libre. Si un élément grandit pour le remplir (`grow`, `flex-1` ), l'alignement n'a aucun effet visible.
- `justify-start` et `justify-end` suivent la direction d'écriture. Avec `dir="rtl"`, le début de la ligne est sur la droite.

## Voir aussi

- [Alignement des éléments sur l’axe transversal](/fr/utilities/grid-and-flexbox-utilities/align-items/)
- [Alignement sur les deux axes en Flexbox](/fr/utilities/grid-and-flexbox-utilities/flex-align/)
- [Alignement du contenu sur les deux axes](/fr/utilities/grid-and-flexbox-utilities/place-content/)
- [Direction de l’axe principal](/fr/utilities/flex/flex-direction/)
