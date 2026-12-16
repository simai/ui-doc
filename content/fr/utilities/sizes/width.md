---
title: "Largeur"
description: "Définir une largeur d'élément en utilisant l'échelle de taille, une fraction ou un pourcentage de sa largeur d'élément parent, son contenu, ou la largeur de la vue."
---

# Largeur

Les classes de largeur définissent la propriété `width`. Utilisez-les pour tailler un élément à une valeur d'échelle, une fraction de sa largeur parent, son contenu ou le viewport.

## Exemples

### Échelle de taille

Les classes de `w-a0` à `w-i9` utilisent l'échelle de taille. La lettre identifie le groupe et le chiffre sélectionne une étape à l'intérieur de celui-ci. L'étiquette ci-dessus montre la classe qui définit sa largeur.

:::example {id="utilities/sizes/width" label="Largeur à partir de l'échelle de taille"}
:::

### Fractions du parent

Les fractions spécifient une part de la largeur des deux. Utilisez les cinquièmes, sixièmes et douzièmes pour construire des lignes de colonnes.

:::example {id="utilities/sizes/width-fractions" label="Fractions de la largeur de la mère"}
:::

### Pourcentages

Classes de `w-1` à `w-99` largeur de jeu en pourcentage de la largeur de parent. en un pour cent d'augmentations.

:::example {id="utilities/sizes/width-percent" label="Largeur en pourcentage"}
:::

### Adapter les dimensions au contenu

Le contour tiret marque le parent. `w-auto` remplit sa largeur. `w-fit` et `w-max` s'adaptent au texte complet, tandis que `w-min` s'adapte au mot le plus long.

:::example {id="utilities/sizes/width-content" label="w-auto, w-fit, w-min et w-max"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture applique la classe à partir de cette largeur de fenêtre vers le haut. Redimensionner la fenêtre. La barre remplit sa colonne sur des écrans étroits, prend la moitié de la largeur de `md` vers le haut et prend un tiers de `xl` vers le haut.

:::example {id="utilities/sizes/width-responsive" label="Épaisseur selon la largeur de la fenêtre"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `w-auto` | `width: auto` | — |
| `w-1/2` | `width: 50%` | — |
| `w-1/3` | `width: 33.333333%` | — |
| `w-2/3` | `width: 66.666667%` | — |
| `w-1/4` | `width: 25%` | — |
| `w-3/4` | `width: 75%` | — |
| `w-1/5` | `width: 20%` | — |
| `w-2/5` | `width: 40%` | — |
| `w-3/5` | `width: 60%` | — |
| `w-4/5` | `width: 80%` | — |
| `w-1/6` | `width: 16.666667%` | — |
| `w-5/6` | `width: 83.333333%` | — |
| `w-1/12` | `width: 8.333333%` | — |
| `w-5/12` | `width: 41.666667%` | — |
| `w-7/12` | `width: 58.333333%` | — |
| `w-11/12` | `width: 91.666667%` | — |
| `w-full` | `width: 100%` | — |
| `w-screen` | `width: 100vw` | — |
| `w-screen-{value}` | `width: var(--sf-viewport-width-{value})` | `small`, `large`, `dynamic` |
| `w-{value}` | `width: -webkit-{value}-content; width: -moz-{value}-content; width: {value}-content` | `min`, `max`, `fit` |
| `w-px` | `width: 1px` | — |
| `w-0` | `width: 0` | — |
| `w-measure-{value}` | `width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `w-{value}` | `width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes) pour ce module les noms de classe précédents et leurs remplacements.

[Conditions](/fr/guide/utilities/conditions/) : les préfixes de viewport sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état sont indisponibles. Par exemple, `sm:w-auto`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes utilisent des jetons de thème. Changer un jeton affecte chaque classe, composant et règle de thème qui l'utilise. Définissez le jeton dans votre thème de projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/) pour la liste complète.

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-viewport-width-small` | `100vw` |
| `--sf-viewport-width-large` | `100vw` |
| `--sf-viewport-width-dynamic` | `100vw` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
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

- Pour une icône spécifique, avatar, champ ou colonne de largeur fixe, utilisez une classe d'échelle de taille comme `w-e8`. Voir la [échelle de taille](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive) pour les valeurs d'étape.
- Utilisez des fractions telles que `w-1/2`, `w-1/3` et `w-3/12` pour les colonnes dans une rangée. `w-1/1` et `w-full` ont la même valeur.
- Utilisez `w-1` jusqu'à `w-99` pour un pourcentage et `w-full` pour la largeur complète.
- Utilisez `w-fit` pour adapter le texte à la largeur de la parenté. `w-max` place le texte sur une ligne, qui s'étend au-delà de la parenté si le texte est plus long.
- Utilisez `w-auto` pour restaurer la largeur par défaut, par exemple pour surpasser une largeur définie à un point de rupture plus petit.

```html
<div class="flex">
  <aside class="w-3/12">Menu</aside>
  <main class="w-9/12">Contenu</main>
</div>

<img class="w-d6 h-d6" src="avatar.png" alt="">
```

### Unités de largeur de la fenêtre

`w-screen` correspond à la largeur de la fenêtre. `w-screen-small`, `w-screen-large` et `w-screen-dynamic` utilisent les variables du thème pour la petite, la grande et la largeur dynamique de la fenêtre (`svw`, `lvw` et `dvw`). Les navigateurs qui ne reconnaissent pas ces unités utilisent la largeur de la fenêtre.

### Épaisseur selon la largeur de la fenêtre

La classe de base fixe la largeur sur des écrans étroits. Une classe préfixée s'applique à partir de son point de rupture vers le haut.

```html
<div class="w-full md:w-1/2 xl:w-1/3">Carte</div>
```

## Limites

- La largeur comprend la marge intérieure et les bords parce que le Framework applique `box-sizing: border-box` à tous les éléments.
- Les fractions et les pourcentages utilisent la largeur parent. La largeur n'a aucun effet sur un élément en ligne. Donnez-lui un type d'affichage qui accepte une largeur, comme `inline-block`.
- Dans une fenêtre avec une barre de défilement verticale, `w-screen` est plus large que la zone de page et provoque le défilement horizontal.
- Cette famille ne soutient ni les préfixes d'état ni les valeurs négatives.

## Voir aussi

- [Largeur minimale](/fr/utilities/sizes/min-width/)
- [Largeur maximale](/fr/utilities/sizes/max-width/)
- [Hauteur](/fr/utilities/sizes/height/)
- [Échelle de taille](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive)
- [Affichage](/fr/utilities/layout/display/)
