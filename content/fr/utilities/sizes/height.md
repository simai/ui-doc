---
title: "Hauteur"
description: "Définir une hauteur d'élément en utilisant l'échelle de taille, une fraction de la hauteur de son parent, son contenu, ou une fraction de la hauteur de la fenêtre."
---

# Hauteur

Les classes de hauteur définissent la propriété `height`. Utilisez-les pour tailler un élément à une valeur à l'échelle, une fraction d'un parent avec une hauteur spécifiée, son contenu, ou la fenêtre.

## Exemples

### Échelle de taille

Les classes de `h-a0` à `h-i9` utilisent l'échelle de taille. La lettre identifie le groupe et le chiffre choisit une étape à l'intérieur. L'étiquette sous chaque barre montre la classe qui définit sa hauteur.

:::example {id="utilities/sizes/height" label="Hauteur par rapport à l'échelle de taille"}
:::

### Fractions du parent

Chaque fraction représente une part de la hauteur du parent. Le parent a besoin d'une hauteur spécifiée. Dans cet exemple, le contour tiret marque un parent avec `h-f0`.

:::example {id="utilities/sizes/height-fractions" label="Fractions de la hauteur du parent"}
:::

### Adapter les dimensions au contenu

Dans une rangée flexible, un article avec `h-auto` s'étend jusqu'à la hauteur de la rangée. Utilisez `h-fit`, `h-min`, ou `h-max` pour le tailler à son contenu et empêcher l'étirement.

:::example {id="utilities/sizes/height-content" label="h-auto, h-fit, h-min et h-max"}
:::

### Fractions de la fenêtre

Les classes de `h-screen-1/4` à `h-screen-3/4` définissent une fraction de la hauteur de la fenêtre. Redimensionnez la fenêtre verticalement pour voir les barres changer de hauteur.

:::example {id="utilities/sizes/height-screen" label="Fractions de la hauteur de la fenêtre"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture applique la classe de cette largeur de fenêtre vers le haut. Allégez la fenêtre pour voir la barre grandir plus haut à `md` et plus haut à nouveau à `xl`.

:::example {id="utilities/sizes/height-responsive" label="Hauteur selon la largeur de la fenêtre"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `h-auto` | `height: auto` | — |
| `h-1/2` | `height: 50%` | — |
| `h-1/3` | `height: 33.333333%` | — |
| `h-2/3` | `height: 66.666667%` | — |
| `h-1/4` | `height: 25%` | — |
| `h-3/4` | `height: 75%` | — |
| `h-1/5` | `height: 20%` | — |
| `h-2/5` | `height: 40%` | — |
| `h-3/5` | `height: 60%` | — |
| `h-4/5` | `height: 80%` | — |
| `h-1/6` | `height: 16.666667%` | — |
| `h-5/6` | `height: 83.333333%` | — |
| `h-full` | `height: 100%` | — |
| `h-screen` | `height: 100vh` | — |
| `h-screen-{value}` | `height: var(--sf-viewport-height-{value})` | `small`, `large`, `dynamic` |
| `h-screen-1/2` | `height: 50vh` | — |
| `h-screen-1/3` | `height: 33.333333vh` | — |
| `h-screen-2/3` | `height: 66.666667vh` | — |
| `h-screen-1/4` | `height: 25vh` | — |
| `h-screen-3/4` | `height: 75vh` | — |
| `h-{value}` | `height: -webkit-{value}-content; height: -moz-{value}-content; height: {value}-content` | `min`, `max`, `fit` |
| `h-px` | `height: 1px` | — |
| `h-0` | `height: 0` | — |
| `h-{value}` | `height: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes) pour ce module les noms de classe précédents et leurs remplacements.

[Conditions](/fr/guide/utilities/conditions/) : les préfixes de viewport sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état sont indisponibles. Par exemple, `sm:h-auto`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes utilisent des jetons de thème. Changer un jeton affecte chaque classe, composant et règle de thème qui l'utilise. Définissez le jeton dans votre thème de projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/) pour la liste complète.

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-viewport-height-small` | `100vh` |
| `--sf-viewport-height-large` | `100vh` |
| `--sf-viewport-height-dynamic` | `100vh` |
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-b1` | `0.6875rem` |
| `--sf-b2` | `0.75rem` |
| `--sf-b3` | `0.8125rem` |
| `--sf-b4` | `0.875rem` |
| `--sf-b5` | `0.9375rem` |
| `--sf-b6` | `1rem` |
| `--sf-b7` | `1.0625rem` |
| `--sf-b8` | `1.125rem` |
| `--sf-b9` | `1.1875rem` |
| `--sf-c0` | `1.25rem` |
| `--sf-c1` | `1.375rem` |
| `--sf-c2` | `1.5rem` |
| `--sf-c3` | `1.625rem` |
| `--sf-c4` | `1.75rem` |
| `--sf-c5` | `1.875rem` |
| `--sf-c6` | `2rem` |
| `--sf-c7` | `2.125rem` |
| `--sf-c8` | `2.25rem` |
| `--sf-c9` | `2.375rem` |
| `--sf-d0` | `2.5rem` |
| `--sf-d1` | `2.75rem` |
| `--sf-d2` | `3rem` |
| `--sf-d3` | `3.25rem` |
| `--sf-d4` | `3.5rem` |
| `--sf-d5` | `3.75rem` |
| `--sf-d6` | `4rem` |
| `--sf-d7` | `4.25rem` |
| `--sf-d8` | `4.5rem` |
| `--sf-d9` | `4.75rem` |
| `--sf-e0` | `5rem` |
| `--sf-e1` | `5.5rem` |
| `--sf-e2` | `6rem` |
| `--sf-e3` | `6.5rem` |
| `--sf-e4` | `7rem` |
| `--sf-e5` | `7.5rem` |
| `--sf-e6` | `8rem` |
| `--sf-e7` | `8.5rem` |
| `--sf-e8` | `9rem` |
| `--sf-e9` | `9.5rem` |
| `--sf-f0` | `10rem` |
| `--sf-f1` | `11rem` |
| `--sf-f2` | `12rem` |
| `--sf-f3` | `13rem` |
| `--sf-f4` | `14rem` |
| `--sf-f5` | `15rem` |
| `--sf-f6` | `16rem` |
| `--sf-f7` | `17rem` |
| `--sf-f8` | `18rem` |
| `--sf-f9` | `19rem` |
| `--sf-g0` | `20rem` |
| `--sf-g1` | `22rem` |
| `--sf-g2` | `24rem` |
| `--sf-g3` | `26rem` |
| `--sf-g4` | `28rem` |
| `--sf-g5` | `30rem` |
| `--sf-g6` | `32rem` |
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h1` | `44rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h5` | `60rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h8` | `72rem` |
| `--sf-h9` | `76rem` |
| `--sf-i0` | `80rem` |
| `--sf-i1` | `88rem` |
| `--sf-i2` | `96rem` |
| `--sf-i3` | `104rem` |
| `--sf-i4` | `112rem` |
| `--sf-i5` | `120rem` |
| `--sf-i6` | `128rem` |
| `--sf-i7` | `136rem` |
| `--sf-i8` | `144rem` |
| `--sf-i9` | `152rem` |

## Utilisation

### Choix d'une valeur

- Pour une barre, une icône ou un aperçu avec une hauteur spécifique, utilisez une classe d'échelle de taille comme `h-d6`. Voir la [échelle de taille](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive) pour les valeurs d'étape.
- À l'intérieur d'un parent ayant une hauteur spécifiée, utilisez une fraction de `h-1/2` à `h-5/6`, ou utilisez `h-full`.
- Utilisez le `h-auto` par défaut pour la hauteur basée sur le contenu. Dans les configurations flexibles et de grille, utilisez `h-fit`, `h-min` ou `h-max` lorsque l'élément s'étirerait autrement.
- `h-min` et `h-max` sont les noms préférés. `h-content-min` et `h-content-max` produisent les mêmes valeurs.

```html
<div class="h-f0">
  <div class="h-1/2">La moitié de la taille de la mère</div>
</div>
```

### Hauteur de la fenêtre

`h-screen` correspond à la hauteur de la fenêtre (`100vh`). Des classes comme `h-screen-1/2` en utilisent une fraction. Dans un navigateur mobile, la hauteur visible varie lorsque la barre d’adresse apparaît ou disparaît. `h-screen-small`, `h-screen-large` et `h-screen-dynamic` utilisent les variables du thème pour la petite, la grande et la hauteur dynamique de la fenêtre (`svh`, `lvh` et `dvh`). Les navigateurs qui ne reconnaissent pas ces unités utilisent la hauteur de la fenêtre.

```html
<section class="h-screen-dynamic">Section introductive</section>
```

Si le contenu peut être plus haut que le viewport, fixer une hauteur minimale en utilisant [`min-h-screen`](/fr/utilities/sizes/min-height/).

### Hauteur selon la largeur de la fenêtre

```html
<div class="h-d6 md:h-e6">Bannière</div>
```

## Limites

- Une fraction de la hauteur parent (`h-1/2`, `h-full` ) nécessite un parent avec une hauteur spécifiée. Sinon, le contenu détermine la hauteur élément.
- La hauteur comprend la marge intérieure et les bords parce que le Framework applique `box-sizing: border-box` à tous les éléments.
- Le contenu plus haut que la hauteur spécifiée déborde l'élément. Ajoutez un [Utilitaire de débordement](/fr/utilities/layout/overflow/) pour le faire défiler ou le clipter.
- Cette famille ne soutient ni les préfixes d'état ni les valeurs négatives.

## Voir aussi

- [Hauteur minimale](/fr/utilities/sizes/min-height/)
- [Hauteur maximale](/fr/utilities/sizes/max-height/)
- [Largeur](/fr/utilities/sizes/width/)
- [Échelle de taille](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive)
- [Débordement](/fr/utilities/layout/overflow/)
