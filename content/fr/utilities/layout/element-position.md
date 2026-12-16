---
title: "Position de l'élément"
description: "Définissez le mode de positionnement, les décalages logiques et les décalages en fonction des fractions de la largeur."
---

# Position de l'élément

Classes de position définies `position` (`static`, `relative`, `absolute`, `fixed`, ou `sticky` ) et décalages de la partie supérieure, inférieure, début en ligne et fin en ligne. Utilisez-les pour les badges de carte, les superpositions et les en-têtes collants. Utilisez `offset-*` pour déplacer un bloc par une fraction d'une largeur de rangée.

## Exemple

### Mode de positionnement

Chaque échantillon utilise `top-b6 inline-start-b6`. Ces décalages n'ont aucun effet sur `static`. Avec `relative`, l'élément se déplace tout en conservant sa place dans le débit normal. Avec `absolute`, il laisse le débit normal et est positionné contre l'ancêtre positionné le plus proche. Faites glisser le dernier échantillon pour voir l'en-tête `sticky top-0` rester en haut.

:::example {id="utilities/layout/element-position-type" label="Statique, relative, absolue et collante"}
:::

### Côtés et angles

Chaque cadre `relative` contient un élément `absolute`. L'étiquette ci-dessus donne ses offsets.

:::example {id="utilities/layout/element-position" label="inset-0, inset-x-0, inset-y-0, angles et inset-center"}
:::

### Fractions et échelle de taille

À gauche, les badges sont assis à des fractions de la largeur et de la hauteur du cadre. À droite, les décalages de taille négative placent le compte au-delà du coin du bouton.

:::example {id="utilities/layout/element-position-scale" label="inline-start-1/4 à 3/4 et -top-b2 -inline-end-b2"}
:::

### Décalage et largeur de la fenêtre

`offset-*` ajoute une marge de démarrage en ligne égale à une fraction de la largeur mère. Redimensionne la fenêtre : l'échantillon final ne se déplace que de `md` vers le haut.

:::example {id="utilities/layout/element-position-offset" label="offset-2/12, offset-6/12 et md:offset-3/12"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `top-0` | `top: 0` | — |
| `inline-end-0` | `inset-inline-end: 0` | — |
| `bottom-0` | `bottom: 0` | — |
| `inline-start-0` | `inset-inline-start: 0` | — |
| `top-auto` | `top: auto` | — |
| `inline-end-auto` | `inset-inline-end: auto` | — |
| `bottom-auto` | `bottom: auto` | — |
| `inline-start-auto` | `inset-inline-start: auto` | — |
| `top-1/2` | `top: 50%` | — |
| `inline-end-1/2` | `inset-inline-end: 50%` | — |
| `bottom-1/2` | `bottom: 50%` | — |
| `inline-start-1/2` | `inset-inline-start: 50%` | — |
| `top-1/3` | `top: 33.333333%` | — |
| `inline-end-1/3` | `inset-inline-end: 33.333333%` | — |
| `bottom-1/3` | `bottom: 33.333333%` | — |
| `inline-start-1/3` | `inset-inline-start: 33.333333%` | — |
| `top-2/3` | `top: 66.666667%` | — |
| `inline-end-2/3` | `inset-inline-end: 66.666667%` | — |
| `bottom-2/3` | `bottom: 66.666667%` | — |
| `inline-start-2/3` | `inset-inline-start: 66.666667%` | — |
| `top-1/4` | `top: 25%` | — |
| `inline-end-1/4` | `inset-inline-end: 25%` | — |
| `bottom-1/4` | `bottom: 25%` | — |
| `inline-start-1/4` | `inset-inline-start: 25%` | — |
| `top-3/4` | `top: 75%` | — |
| `inline-end-3/4` | `inset-inline-end: 75%` | — |
| `bottom-3/4` | `bottom: 75%` | — |
| `inline-start-3/4` | `inset-inline-start: 75%` | — |
| `top-1/5` | `top: 20%` | — |
| `inline-end-1/5` | `inset-inline-end: 20%` | — |
| `bottom-1/5` | `bottom: 20%` | — |
| `inline-start-1/5` | `inset-inline-start: 20%` | — |
| `top-2/5` | `top: 40%` | — |
| `inline-end-2/5` | `inset-inline-end: 40%` | — |
| `bottom-2/5` | `bottom: 40%` | — |
| `inline-start-2/5` | `inset-inline-start: 40%` | — |
| `top-3/5` | `top: 60%` | — |
| `inline-end-3/5` | `inset-inline-end: 60%` | — |
| `bottom-3/5` | `bottom: 60%` | — |
| `inline-start-3/5` | `inset-inline-start: 60%` | — |
| `top-4/5` | `top: 80%` | — |
| `inline-end-4/5` | `inset-inline-end: 80%` | — |
| `bottom-4/5` | `bottom: 80%` | — |
| `inline-start-4/5` | `inset-inline-start: 80%` | — |
| `top-1/6` | `top: 16.666667%` | — |
| `inline-end-1/6` | `inset-inline-end: 16.666667%` | — |
| `bottom-1/6` | `bottom: 16.666667%` | — |
| `inline-start-1/6` | `inset-inline-start: 16.666667%` | — |
| `top-5/6` | `top: 83.333333%` | — |
| `inline-end-5/6` | `inset-inline-end: 83.333333%` | — |
| `bottom-5/6` | `bottom: 83.333333%` | — |
| `inline-start-5/6` | `inset-inline-start: 83.333333%` | — |
| `top-1/12` | `top: 8.333333%` | — |
| `inline-end-1/12` | `inset-inline-end: 8.333333%` | — |
| `bottom-1/12` | `bottom: 8.333333%` | — |
| `inline-start-1/12` | `inset-inline-start: 8.333333%` | — |
| `top-5/12` | `top: 41.666667%` | — |
| `inline-end-5/12` | `inset-inline-end: 41.666667%` | — |
| `bottom-5/12` | `bottom: 41.666667%` | — |
| `inline-start-5/12` | `inset-inline-start: 41.666667%` | — |
| `top-7/12` | `top: 58.333333%` | — |
| `inline-end-7/12` | `inset-inline-end: 58.333333%` | — |
| `bottom-7/12` | `bottom: 58.333333%` | — |
| `inline-start-7/12` | `inset-inline-start: 58.333333%` | — |
| `top-11/12` | `top: 91.666667%` | — |
| `inline-end-11/12` | `inset-inline-end: 91.666667%` | — |
| `bottom-11/12` | `bottom: 91.666667%` | — |
| `inline-start-11/12` | `inset-inline-start: 91.666667%` | — |
| `top-full` | `top: 100%` | — |
| `inline-end-full` | `inset-inline-end: 100%` | — |
| `bottom-full` | `bottom: 100%` | — |
| `inline-start-full` | `inset-inline-start: 100%` | — |
| `inset-0` | `top: 0; inset-inline-end: 0; bottom: 0; inset-inline-start: 0` | — |
| `inset-x-0` | `inset-inline-end: 0; inset-inline-start: 0` | — |
| `inset-y-0` | `top: 0; bottom: 0` | — |
| `inset-center` | `inset-inline-start: 50%; top: 50%` | — |
| `top-{value}` | `top: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-top-{value}` | `top: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-end-{value}` | `inset-inline-end: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-end-{value}` | `inset-inline-end: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `bottom-{value}` | `bottom: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-bottom-{value}` | `bottom: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `inline-start-{value}` | `inset-inline-start: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-inline-start-{value}` | `inset-inline-start: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-start-{value}` | `top: var(--sf-{value}); inset-block-start: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-start-{value}` | `top: calc(0rem - var(--sf-{value})); inset-block-start: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `block-end-{value}` | `bottom: var(--sf-{value}); inset-block-end: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `-block-end-{value}` | `bottom: calc(0rem - var(--sf-{value})); inset-block-end: calc(0rem - var(--sf-{value}))` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |
| `offset-1/12` | `margin-inline-start: 8.333333%` | — |
| `offset-2/12` | `margin-inline-start: 16.666667%` | — |
| `offset-3/12` | `margin-inline-start: 25%` | — |
| `offset-4/12` | `margin-inline-start: 33.333333%` | — |
| `offset-5/12` | `margin-inline-start: 41.666667%` | — |
| `offset-6/12` | `margin-inline-start: 50%` | — |
| `offset-7/12` | `margin-inline-start: 58.333333%` | — |
| `offset-8/12` | `margin-inline-start: 66.666667%` | — |
| `offset-9/12` | `margin-inline-start: 75%` | — |
| `offset-10/12` | `margin-inline-start: 83.333333%` | — |
| `offset-11/12` | `margin-inline-start: 91.666667%` | — |
| `static` | `position: static` | — |
| `fixed` | `position: fixed` | — |
| `absolute` | `position: absolute` | — |
| `relative` | `position: relative` | — |
| `sticky` | `position: sticky` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:top-0`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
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

### Mode de positionnement

- `relative` maintient l'élément dans le débit normal et le déplace de sa position d'origine. Un usage courant est sur le parent d'un enfant `absolute` pour établir sa référence de positionnement.
- `absolute` supprime l'élément du débit normal et le positionne par rapport à l'ancêtre le plus proche dont la position est autre que `static`.
- `fixed` positionne l'élément par rapport à la fenêtre de manière à ce qu'il reste en place pendant que la page défile.
- `sticky` fait défiler le contenu jusqu'à ce qu'il atteigne son décalage, puis reste là dans son parent.
- `static` maintient l'élément dans le débit normal et ignore les décalages. Utilisez-le pour surpasser le positionnement à un point de rupture, comme dans `absolute md:static`.

### Décalages

Les côtés utilisent des noms logiques : `inline-start` et `inline-end` signifient le début et la fin de la ligne. `top` et `bottom` sont des côtés physiques. `block-start` et `block-end` marquent le début et la fin du bloc, correspondant à `top` et `bottom` dans l'écriture horizontale.

| Valeur | Exemple | Emballage |
|:---|:---|:---|
| `0`, `auto`, `full` | `top-0`, `inline-end-full` | Zéro, automatique, `100%` |
| Fraction | `top-1/2`, `inline-start-3/12` | Fraction de la dimension de l'ancêtre de positionnement |
| Échelle de taille | `bottom-b2`, `block-start-c6` | Jeton `--sf-{value}` |
| Échelle de taille négative | `-top-b2`, `-inline-end-a8` | symbolisation avec un signe moins |

Utilisez `inset-0` pour les quatre côtés, `inset-x-0` pour le démarrage et l'extrémité en ligne et `inset-y-0` pour le haut et le bas.

```html
<div class="relative">
  <img src="photo.jpg" alt="">
  <span class="absolute top-b2 inline-end-b2">Nouveau</span>
</div>
```

### Centrage

`inset-center` place l'élément haut en ligne-démarrer coin au centre de sa boîte de positionnement. Pour centrer l'élément lui-même, traduire par la moitié de sa taille:

```html
<div class="absolute inset-center -translate-x-half -translate-y-half">…</div>
```

### Décalage

`offset-1/12` par `offset-11/12` set `margin-inline-start` dans les douzièmes de la largeur des parents. Combiner un décalage avec `w-*/12` pour positionner un bloc dans une grille de 12 colonnes.

```html
<div class="flex">
  <div class="offset-3/12 w-6/12">Centred dans une grille de 12 colonnes</div>
</div>
```

### Largeur de la fenêtre

Un préfixe de point de rupture applique la classe de cette largeur de fenêtre vers le haut, comme dans `md:absolute`, `md:top-0`, ou `md:offset-3/12`. Pour les valeurs négatives, mettre le signe moins avant le préfixe : `-md:top-b2`.

## Limites

- Les coordonnées n'ont aucun effet sur les éléments `static`. Un élément `absolute` utilise comme référence son ancêtre positionné le plus proche, ou le bloc contenant initial s'il n'a pas de tel ancêtre.
- Un élément `sticky` colle dans l'ancêtre le plus proche dont `overflow` diffère de `visible`. Si cet ancêtre ne défile jamais, l'élément ne collera jamais.
- `inset-center` utilise des coordonnées logiques, tandis que `-translate-x-half` utilise des coordonnées physiques. Dans une disposition droite à gauche, utilisez `translate-x-half` pour centrer l'élément.
- Les fractions négatives ne sont pas disponibles. Par exemple, il n'y a pas de `-top-1/2`.
- Ces classes n'ont pas de variantes d'état.

## Voir aussi

- [Position sur l’axe Z](/fr/utilities/layout/z-index/)
- [Translation](/fr/utilities/transform/transform-translate/)
- [Largeur](/fr/utilities/sizes/width/)
- [Marge extérieure](/fr/utilities/indents/margin/)
