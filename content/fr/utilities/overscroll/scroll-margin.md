---
title: "Marge de défilement"
description: "Laisser un espace autour d'un élément lorsqu'il est défilé vers lui avec une ancre, un script, ou défiler en snapping."
---

# Marge de défilement

`scroll-m*` classe défini `scroll-margin`, l'espace que le navigateur laisse autour d'une cible lorsqu'il s'y déplace à travers un lien d'ancrage, `scrollIntoView`, ou défilement de snapping. L'élément garde sa position dans la mise en page. Utilisez ces classes pour les sections au-dessous d'un en-tête fixe ou de cartes qui devraient s'arrêter à court d'un bord strip.

## Exemple

Faites glisser les deux bandes de côté. Leurs cartes s'emparent du début de la bande. Sans marge, la carte est assise à la hauteur du bord. Avec `scroll-m-inline-start-4`, l'écart révèle une partie de la carte précédente.

:::example {id="utilities/overscroll/scroll-margin" label="Lacune à une position d’accrochage"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `scroll-m-{value}` | `scroll-margin: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-top-{value}` | `scroll-margin-top: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-end-{value}` | `scroll-margin-inline-end: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-bottom-{value}` | `scroll-margin-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-start-{value}` | `scroll-margin-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-inline-{value}` | `scroll-margin-inline-end: var(--sf-space-{value}); scroll-margin-inline-start: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `scroll-m-block-{value}` | `scroll-margin-top: var(--sf-space-{value}); scroll-margin-bottom: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Pour les noms de classe précédents et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-space-0` | `0` |
| `--sf-space-1/4` | `0.25rem; at lg and up: var(--sf-a4)` |
| `--sf-space-1/3` | `0.5rem; at lg and up: var(--sf-a8)` |
| `--sf-space-1/2` | `0.5rem; at lg and up: 0.75rem` |
| `--sf-space-1` | `var(--sf-b2); at lg and up: var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); at lg and up: var(--sf-c0)` |
| `--sf-space-3` | `var(--sf-b6); at lg and up: var(--sf-c2)` |
| `--sf-space-4` | `var(--sf-c2); at lg and up: var(--sf-c6)` |
| `--sf-space-5` | `var(--sf-c6); at lg and up: var(--sf-d0)` |
| `--sf-space-6` | `var(--sf-c6); at lg and up: var(--sf-d2)` |
| `--sf-space-7` | `var(--sf-d0); at lg and up: var(--sf-d6)` |
| `--sf-space-8` | `var(--sf-d2); at lg and up: var(--sf-e0)` |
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

Échapper la barre oblique dans CSS comme dans `var(--sf-space-1\/4)`.

## Utilisation

### Section au-dessous d'un en-tête fixe

Un en-tête fixe peut masquer le début d'une destination d'ancrage. Ajoutez une marge de défilement supérieure pour laisser de la place pour elle :

```html
<header class="sticky top-0">…</header>
<section id="price" class="scroll-m-top-8">…</section>
```

### Côtés et échelle

| Modèle | Côté |
| :--- | :--- |
| `scroll-m-{value}` | Tous les côtés |
| `scroll-m-top-{value}`, `scroll-m-bottom-{value}` | Haut ou bas |
| `scroll-m-block-{value}` | Haut et bas |
| `scroll-m-inline-start-{value}`, `scroll-m-inline-end-{value}` | Début et fin de ligne |
| `scroll-m-inline-{value}` | Début et fin de ligne |

Ces noms suivent la convention des classes `m-*`. Les formes abrégées `scroll-mt-*`, `scroll-mb-*` et `scroll-my-*` sont des alias historiques de l’échelle principale. Elles restent utilisables jusqu’au 1er janvier 2027.

L'échelle principale utilise les étapes d'espacement `0`, `1/4`, `1/3`, `1/2` et `1` par `8`. Leurs jetons `--sf-space-*` se développent sur des écrans larges. L'échelle étendue utilise des jetons de taille fixe `a0` par `i9`, y compris des classes négatives telles que `-scroll-m-*`. Il n'a pas de classes `scroll-my-*` ou `scroll-m-inline-*`.

```html
<div class="scroll-mt-c6">2rem marge de défilement à chaque largeur de viewport</div>
```

## Limites

- La marge ne s'applique qu'en défilant vers la cible. Elle n'affecte pas la mise en page ou les éléments voisins. Pour les écarts entre les éléments, voir [Marge extérieure](/fr/utilities/indents/margin/).
- `inline-start` et `inline-end` se réfèrent aux côtés logiques. Ils changent de côté en écriture de droite à gauche.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Marge intérieure de défilement](/fr/utilities/overscroll/scroll-padding/)
- [Alignement des points d’accrochage](/fr/utilities/overscroll/scroll-snap-align/)
- [Comportement du défilement](/fr/utilities/overscroll/overscroll-behavior-smooth/)
