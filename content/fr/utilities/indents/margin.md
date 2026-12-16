---
title: "Marge extérieure"
description: "Placez l'espace autour d'un élément de tous les côtés, d'un côté ou le long d'un axe. Utilisez des marges négatives ou automatiques au besoin."
---

# Marge extérieure

Les classes `m-*` définissent la propriété `margin`, créant un espace entre un élément et ses bords voisins ou ses bords parent. Utilisez des marges pour séparer les blocs, alignez un élément avec un bord en utilisant `auto`, ou tirez un élément vers l'extérieur avec une valeur négative.

## Exemple

### Échelle d'espacement

Le bloc foncé est situé à l'intérieur du contour en tirets. La bande de lumière entre eux montre la marge. Chaque étiquette donne la classe appliquée au bloc foncé.

:::example {id="utilities/indents/margin" label="m-0 à m-4"}
:::

### Un côté ou un axe

Utilisez `m-top-*` et `m-bottom-*` pour le haut et le bas, `m-inline-start-*` et `m-inline-end-*` pour le début et la fin d'une ligne et `m-inline-*` et `m-block-*` pour les deux extrémités de l'axe en ligne ou de bloc.

:::example {id="utilities/indents/margin-sides" label="Côtés et axes"}
:::

### Début et fin de ligne

Les côtés `inline-start` et `inline-end` suivent la direction du texte. Avec `dir="rtl"`, une ligne commence à droite et la marge de départ se déplace là aussi.

:::example {id="utilities/indents/margin-direction" label="m-inline-start en LTR et RTL"}
:::

### Marge négative

Un signe de tête moins tire l'élément vers l'extérieur, sur un bloc adjacent ou au-delà de son bord parent.

:::example {id="utilities/indents/margin-negative" label="-m-top-3 et -m-inline-start-3"}
:::

### Marge automatique

Une marge `auto` absorbe l'espace disponible sur son côté. Utilisez-le pour centrer un bloc de largeur fixe ou pousser un élément flexible vers le bord lointain.

:::example {id="utilities/indents/margin-auto" label="m-inline-auto, m-inline-start-auto et m-top-auto"}
:::

### Échelle fixe

Les classes `m-a4` et `m-c4` utilisent l'échelle `--sf-a0` par `--sf-i9` et conservent la même taille à chaque largeur de viewport.

:::example {id="utilities/indents/margin-ext" label="m-a4 à m-d0"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture s'applique à partir de la largeur spécifiée vers le haut. Redimensionner le viewport : la marge autour du bloc augmente à `md`.

:::example {id="utilities/indents/margin-responsive" label="m-1 md:m-5"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `m-{value}` | `margin: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-top-{value}` | `margin-top: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-end-{value}` | `margin-inline-end: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-bottom-{value}` | `margin-bottom: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-start-{value}` | `margin-inline-start: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-inline-{value}` | `margin-left: var(--sf-space-{value}); margin-right: var(--sf-space-{value}); margin-inline: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `m-block-{value}` | `margin-top: var(--sf-space-{value}); margin-bottom: var(--sf-space-{value}); margin-block: var(--sf-space-{value})` | `auto`, `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-0` | `margin: calc(0rem - var(--sf-space-0))` | — |
| `-m-top-0` | `margin-top: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-end-0` | `margin-inline-end: calc(0rem - var(--sf-space-0))` | — |
| `-m-bottom-0` | `margin-bottom: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-start-0` | `margin-inline-start: calc(0rem - var(--sf-space-0))` | — |
| `-m-inline-0` | `margin-left: calc(0rem - var(--sf-space-0)); margin-right: calc(0rem - var(--sf-space-0)); margin-inline: calc(0rem - var(--sf-space-0))` | — |
| `-m-block-0` | `margin-top: calc(0rem - var(--sf-space-0)); margin-bottom: calc(0rem - var(--sf-space-0)); margin-block: calc(0rem - var(--sf-space-0))` | — |
| `-m-{value}` | `margin: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-top-{value}` | `margin-top: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-end-{value}` | `margin-inline-end: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-bottom-{value}` | `margin-bottom: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-start-{value}` | `margin-inline-start: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-inline-{value}` | `margin-left: calc(0rem - var(--sf-space-{value})); margin-right: calc(0rem - var(--sf-space-{value})); margin-inline: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `-m-block-{value}` | `margin-top: calc(0rem - var(--sf-space-{value})); margin-bottom: calc(0rem - var(--sf-space-{value})); margin-block: calc(0rem - var(--sf-space-{value}))` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes) pour les noms anciens et leurs remplacements.

[conditions](/fr/guide/utilities/conditions/) supporté sont les préfixes de viewport `sm:`, `md:`, `lg:`, `xl:` et `xxl:`, comme dans `sm:m-auto`. Cette famille n'a pas de variantes d'état.

Les classes et variables proviennent de la version CSS et sont mises à jour avec elle.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définit les surcharges dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-space-auto` | `auto` |
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; à partir de lg : var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; à partir de lg : var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; à partir de lg : 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); à partir de lg : var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); à partir de lg : var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); à partir de lg : var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); à partir de lg : var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); à partir de lg : var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); à partir de lg : var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); à partir de lg : var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); à partir de lg : var(--sf-e0)` |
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

Échappez les barres dans les noms de variables CSS, comme dans `var(--sf-space-1\/4)`.

## Utilisation

### Choix d'une échelle

L'échelle principale, `m-0` par `m-8`, lit les jetons `--sf-space-*`. Ces jonctions `p-*`, `gap-*` et `space-*` et augmenter à `lg`, donnant plus d'espace sans préfixes de point de rupture. Sur des écrans étroits, les étapes dans chacun de ces couples partagent une valeur : `1/3` et `1/2`, `2` et `3` et `5` et `6`.

Utilisez l'échelle fixe ( `m-a0` par `m-i9` ) pour correspondre à une largeur, une hauteur ou un rayon sur la même échelle à chaque largeur de viewport. Il comprend des côtés individuels et des variantes négatives mais n'a pas de classes d'axe `m-inline-*` ou `m-block-*`.

### Côtés

Utilisez `inline-start` et `inline-end` pour les marges horizontales de sorte que le même markup fonctionne dans les langues droite à gauche.

```html
<div class="m-bottom-3">Paragraphe avec marge inférieure</div>
<span class="m-inline-start-1">Icône après le texte</span>
<section class="m-block-4">Section avec marges supérieures et inférieures</section>
```

### Centrage et alignement sur les bords

```html
<div class="w-f4 m-inline-auto">Bloc centré</div>

<div class="flex gap-1">
  <a href="#">Chapitre</a>
  <a href="#">Chapitre</a>
  <button type="button" class="m-inline-start-auto">Connexion</button>
</div>
```

### Marge négative

Utilisez une marge négative pour étendre un élément dans son espacement intérieur parent, comme avec une image à pleine largeur à l'intérieur d'une carte, ou pour chevaucher des éléments. Placez le préfixe de point de rupture avant le signe moins : `md:-m-top-2`.

```html
<div class="p-3">
  <img class="-m-inline-3 -m-top-3" src="cover.jpg" alt="">
  <p>Texte de la carte</p>
</div>
```

## Limites

- Le CSS inclut des classes `auto` négatives comme `-m-auto`, `-m-top-auto` et `-m-inline-auto`. Leurs valeurs sont invalides, donc les navigateurs rejettent la déclaration et la marge résultante est zéro. Évitez ces classes.
- Marges verticales entre les blocs adjacents dans l'effondrement normal du débit. L'écart est égal à la marge plus grande. Marges dans les conteneurs flexibles et les grilles ne s'effondrent pas.
- Cette famille n'a pas de préfixes d'état tels que `hover:m-1`.

## Voir aussi

- [Marge intérieure](/fr/utilities/indents/padding/)
- [Espace entre éléments de même niveau](/fr/utilities/indents/space/)
- [Affichage](/fr/utilities/layout/display/)
