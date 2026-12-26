---
title: "Marge intérieure"
description: "Définissez l'espace entre le contenu et un bord d'élément sur tous les côtés, d'un côté ou le long d'un axe."
---

# Marge intérieure

Les classes `p-*` définissent `padding`, l'espace entre le contenu et le bord d'un élément. L'arrière-plan couvre cet espace, et la bordure le joint. Utilisez la marge intérieure sur les cartes, boutons, cellules et autres blocs qui nécessitent une place entre le contenu et la bordure.

## Exemple

### Échelle d'espacement

Le framework en tirets est l'élément avec la classe de espacement intérieur. Le bloc sombre est son contenu. La bande de lumière entre eux montre la marge intérieure.

:::example {id="utilities/indents/padding" label="p-0 à p-4"}
:::

### Un côté ou un axe

Utilisez `p-top-*` et `p-bottom-*` pour le haut et le bas, `p-inline-start-*` et `p-inline-end-*` pour le début et la fin d'une ligne et `p-x-*` et `p-y-*` pour les deux extrémités de l'axe en ligne ou de bloc.

:::example {id="utilities/indents/padding-sides" label="Côtés et axes"}
:::

### Début et fin de ligne

Les côtés `inline-start` et `inline-end` suivent la direction du texte. Avec `dir="rtl"`, une ligne commence à droite et la marge intérieure de départ se déplace là aussi.

:::example {id="utilities/indents/padding-direction" label="p-inline-start en LTR et RTL"}
:::

### Échelle fixe

Les classes `p-a4` et `p-c4` utilisent l'échelle `--sf-a0` par `--sf-i9` et conservent la même taille à chaque largeur de viewport.

:::example {id="utilities/indents/padding-ext" label="p-a4 à p-d0"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture s'applique à partir de la largeur spécifiée vers le haut. Redimensionner la vue: la marge intérieure à l'intérieur du cadre augmente à `md`.

:::example {id="utilities/indents/padding-responsive" label="p-1 md:p-5"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `p-{value}` | `padding: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-top-{value}` | `padding-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-end-{value}` | `padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-bottom-{value}` | `padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-x-{value}` | `padding-inline-start: var(--sf-space-{value}); padding-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-y-{value}` | `padding-top: var(--sf-space-{value}); padding-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `p-inline-start-{value}` | `padding-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes) pour les noms anciens et leurs remplacements.

[conditions](/fr/guide/utilities/conditions/) supporté sont les préfixes de viewport `sm:`, `md:`, `lg:`, `xl:` et `xxl:`, comme dans `sm:p-0`. Cette famille n'a pas de variantes d'état.

Les classes et variables proviennent de la version CSS et sont mises à jour avec elle.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définit les surcharges dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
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

L'échelle principale, `p-0` par `p-8`, lit les jetons `--sf-space-*`. Ces jonctions `m-*`, `gap-*` et `space-*` et augmenter à `lg`. Sur des écrans étroits, les étapes dans chacune de ces paires partagent une valeur : `1/3` et `1/2`, `2` et `3` et `5` et `6`.

Utilisez l'échelle fixe ( `p-a0` par `p-i9` ) pour correspondre à une autre taille sur la même échelle à chaque largeur de viewport. Il comprend `p-{size}` et des classes individuelles pour les quatre côtés, mais pas de classes d'axe `p-x-*` ou `p-y-*`.

### Côtés

Utilisez `inline-start`, `inline-end`, ou `p-x-*` pour la marge intérieure horizontal de sorte que le même markup fonctionne dans les langues de droite à gauche.

```html
<div class="p-2">Carte</div>
<button type="button" class="p-x-3 p-y-1">Bouton</button>
<div class="p-top-4 p-inline-end-1/2">Différents côtés</div>
<div class="p-e2">Marge intérieure de l’échelle fixe</div>
```

### Marge intérieure selon la largeur de la fenêtre

```html
<section class="p-2 md:p-4">
  Compact sur écrans étroits, plus spacieux de md
</section>
```

## Limites

- Le espacement intérieur ne peut être négatif.
- Cette famille n'a pas de préfixes d'état tels que `hover:p-1`.

## Voir aussi

- [Marge extérieure](/fr/utilities/indents/margin/)
- [Espace entre éléments de même niveau](/fr/utilities/indents/space/)
