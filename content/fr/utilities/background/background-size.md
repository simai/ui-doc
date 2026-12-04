---
title: "Taille de l’arrière-plan"
description: "Tailler une image de fond pour remplir son élément, s'y installer ou utiliser une largeur spécifique de l'échelle de taille."
---

# Taille de l’arrière-plan

`bg-auto`, `bg-cover`, `bg-contain` et `bg-size-*` ensemble `background-size`. Utilisez `bg-cover` pour les couvertures à saignée complète, `bg-contain` pour afficher une image entière et `bg-size-*` pour une largeur exacte de tuile ou d'icône.

## Exemple

### Mots clés

`bg-auto` utilise la taille intrinsèque de l'image. `bg-cover` remplit l'élément et clips l'excès. `bg-contain` montre l'image entière, laissant de l'espace autour de lui au besoin.

:::example {id="utilities/background/background-size" label="bg-auto, bg-cover et bg-contain"}
:::

### Pourcentages et échelons

`bg-size-{percentage}` définit la largeur de l'image en pourcentage de la largeur de l'élément. `bg-size-{step}` définit la largeur de l'échelle de taille. La hauteur suit le rapport d'aspect image.

:::example {id="utilities/background/background-size-scale" label="bg-size-25 … bg-size-100, bg-size-e0, bg-size-f0"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-auto` | `background-size: auto` | — |
| `bg-cover` | `background-size: cover` | — |
| `bg-contain` | `background-size: contain` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:bg-auto`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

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

### Choisir un utilitaire

| Classe | Comportement |
| :--- | :--- |
| `bg-auto` | Taille de l'image intrinsèque (par défaut navigateur) |
| `bg-cover` | Remplir l'élément, tailler les bords de l'image au besoin |
| `bg-contain` | Adapter l'image entière à l'intérieur de l'élément, en laissant de l'espace si nécessaire |
| `bg-size-0` … `bg-size-100` | Largeur en pourcentage de la largeur de l'élément |
| `bg-size-a0` … `bg-size-i9` | Largeur à partir de l'échelle de taille |

### Image de couverture

```html
<div class="bg-cover bg-center h-f8"
     style="background-image: url(/images/cover.jpg)"></div>
```

### Tuile de motif

Utilisez une étape d'échelle pour définir l'intervalle de répétition de la tuile indépendamment de la taille du fichier source :

```html
<div class="bg-repeat bg-size-c6" style="background-image: url(/images/tile.svg)"></div>
```

### Largeur de la fenêtre

Un préfixe de point de rupture s'applique à sa largeur et au-dessus : `bg-contain md:bg-cover` montre l'image entière sur des écrans étroits et remplit le bloc sur des écrans plus larges.

## Limites

- `bg-size-*` définit une dimension, une largeur. Ces classes ne définissent pas la hauteur de manière indépendante.
- L'échelle `bg-size-a0` par `bg-size-i9` utilise `rem` et grandit avec la taille de la police racine.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Position de l’arrière-plan](/fr/utilities/background/background-position/)
- [Répétition de l’arrière-plan](/fr/utilities/background/background-repeat/)
- [Origine de l’arrière-plan](/fr/utilities/background/background-origin/)
