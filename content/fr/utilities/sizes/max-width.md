---
title: "Largeur maximale"
description: "Limiter la largeur d'un élément en utilisant l'échelle de taille, une largeur de point de rupture, la longueur de ligne ou la largeur de parent."
---

# Largeur maximale

Classes de largeur maximales `max-width`. Un élément peut être plus étroit que la valeur spécifiée. Utilisez ces classes pour limiter la largeur d'un bloc sur des écrans larges, garder des lignes de texte lisibles, ou garder une image dans son parent.

## Exemples

### Échelle de taille

Les classes de `max-w-a0` à `max-w-i9` définissent une limite à partir de l'échelle de taille. Chaque barre utilise `w-full` pour remplir sa colonne jusqu'à cette limite. Lorsque la limite est plus large que la colonne, la barre remplit la colonne.

:::example {id="utilities/sizes/max-width" label="Limites de l'échelle de taille"}
:::

### Limites nommées d’après les points de rupture

Les classes de `max-w-sm` à `max-w-xxl` utilisent des limites nommées après les points de rupture. Une barre remplit sa colonne lorsque la limite est plus large que la colonne. Redimensionner le viewport pour voir comment les limites diffèrent.

:::example {id="utilities/sizes/max-width-container" label="max-w-sm … max-w-xxl"}
:::

### Longueur de la ligne

`max-w-prose` limite la longueur de la ligne pour une lecture confortable. `max-w-none` supprime la limite.

:::example {id="utilities/sizes/max-width-prose" label="max-w-prose et max-w-none"}
:::

### Largeur du parent et du contenu

Le contour en tirets marque le parent. Avec `max-w-full`, un élément d'une largeur spécifiée reste dans le parent. `max-w-min` rétrécit le bloc à son mot le plus long, tandis que `max-w-fit` correspond au texte.

:::example {id="utilities/sizes/max-width-content" label="max-w-full, max-w-min et max-w-fit"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture applique la classe à partir de cette largeur de fenêtre vers le haut. Redimensionner la fenêtre. La barre remplit sa colonne sur des écrans étroits et a une limite de largeur de `md` vers le haut.

:::example {id="utilities/sizes/max-width-responsive" label="Limites selon la largeur de la fenêtre"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `max-w-full` | `max-width: 100%` | — |
| `max-w-screen` | `max-width: 100vw` | — |
| `max-w-min` | `max-width: -webkit-min-content; max-width: -moz-min-content; max-width: min-content` | — |
| `max-w-max` | `max-width: -webkit-max-content; max-width: -moz-max-content; max-width: max-content` | — |
| `max-w-fit` | `max-width: -webkit-fit-content; max-width: -moz-fit-content; max-width: fit-content` | — |
| `max-w-0` | `max-width: 0` | — |
| `max-w-none` | `max-width: none` | — |
| `max-w-measure-{value}` | `max-width: var(--sf-measure-{value})` | `20`, `28`, `36`, `44`, `52`, `64`, `80`, `96` |
| `max-w-sm` | `max-width: var(--sf-g6)` | — |
| `max-w-md` | `max-width: var(--sf-h1)` | — |
| `max-w-lg` | `max-width: var(--sf-h5)` | — |
| `max-w-xl` | `max-width: var(--sf-h8)` | — |
| `max-w-xxl` | `max-width: var(--sf-i0)` | — |
| `max-w-{value}` | `max-width: var(--sf-{value})` | `a0`, `a1`, `a2`, `a3`, `a4`, `a5`, `a6`, `a7`, `a8`, `a9`, `b0`, `b1`, `b2`, `b3`, `b4`, `b5`, `b6`, `b7`, `b8`, `b9`, `c0`, `c1`, `c2`, `c3`, `c4`, `c5`, `c6`, `c7`, `c8`, `c9`, `d0`, `d1`, `d2`, `d3`, `d4`, `d5`, `d6`, `d7`, `d8`, `d9`, `e0`, `e1`, `e2`, `e3`, `e4`, `e5`, `e6`, `e7`, `e8`, `e9`, `f0`, `f1`, `f2`, `f3`, `f4`, `f5`, `f6`, `f7`, `f8`, `f9`, `g0`, `g1`, `g2`, `g3`, `g4`, `g5`, `g6`, `g7`, `g8`, `g9`, `h0`, `h1`, `h2`, `h3`, `h4`, `h5`, `h6`, `h7`, `h8`, `h9`, `i0`, `i1`, `i2`, `i3`, `i4`, `i5`, `i6`, `i7`, `i8`, `i9` |

Voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes) pour ce module les noms de classe précédents et leurs remplacements.

[Conditions](/fr/guide/utilities/conditions/) : les préfixes de viewport sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état sont indisponibles. Par exemple, `sm:max-w-full`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes utilisent des jetons de thème. Changer un jeton affecte chaque classe, composant et règle de thème qui l'utilise. Définissez le jeton dans votre thème de projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/) pour la liste complète.

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-g6` | `32rem` |
| `--sf-h1` | `44rem` |
| `--sf-h5` | `60rem` |
| `--sf-h8` | `72rem` |
| `--sf-i0` | `80rem` |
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
| `--sf-g7` | `34rem` |
| `--sf-g8` | `36rem` |
| `--sf-g9` | `38rem` |
| `--sf-h0` | `40rem` |
| `--sf-h2` | `48rem` |
| `--sf-h3` | `52rem` |
| `--sf-h4` | `56rem` |
| `--sf-h6` | `64rem` |
| `--sf-h7` | `68rem` |
| `--sf-h9` | `76rem` |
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

- Pour un formulaire, une carte ou une boîte de dialogue qui devrait cesser de croître sur des écrans larges, combinez `w-full` avec une limite d'échelle telle que `max-w-h0` ou une limite de point de rupture telle que `max-w-md`.
- Pour le texte de l'article, utilisez `max-w-prose`.
- Pour une image ou un autre élément avec une largeur intrinsèque, utilisez `max-w-full` pour qu'elle se rétrécisse avec son parent.
- Utilisez `max-w-none` pour supprimer une limite, par exemple sur des écrans plus larges.

```html
<form class="w-full max-w-g0">…</form>

<article class="max-w-prose">…</article>

<img class="max-w-full" src="photo.jpg" alt="">
```

### Centrer un bloc

Pour centrer un bloc avec une largeur maximale, donnez-lui des marges horizontales automatiques.

```html
<main class="w-full max-w-lg m-inline-auto">…</main>
```

### Limites selon la largeur de la fenêtre

```html
<div class="max-w-none md:max-w-f6">…</div>
```

## Limites

- Les limites de `max-w-sm` à `max-w-xxl` sont des valeurs de pixels fixes dans la version CSS. Les variables de thème ne les affectent pas.
- `max-w-screen` est égal à la largeur de la fenêtre, y compris la barre de défilement verticale.
- La largeur maximale a priorité sur la largeur. Par exemple, un élément avec `w-full max-w-f6` reste dans `max-w-f6`. La largeur minimale a priorité sur la largeur maximale.
- Cette famille ne soutient ni les préfixes d'état ni les valeurs négatives.

## Voir aussi

- [Largeur](/fr/utilities/sizes/width/)
- [Largeur minimale](/fr/utilities/sizes/min-width/)
- [Conteneur](/fr/utilities/layout/container/)
- [Taille maximale du conteneur](/fr/utilities/layout/max-container/)
- [Échelle de taille](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive)
