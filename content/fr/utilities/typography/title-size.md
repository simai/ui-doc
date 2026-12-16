---
title: "Taille des titres"
description: "Applique une taille de la tête avec un espacement de ligne serré à n'importe quel élément."
---

# Taille des titres

De `title-1` à `title-12`, les classes utilisent les mêmes corps que les échelons `text-*` correspondants, avec un interligne plus serré pour les grands textes sur plusieurs lignes. De `title-7` à `title-12`, les corps dépassent `h1` et conviennent aux bandeaux et aux titres d’accueil. Pour appliquer un style de titre complet (corps, famille, graisse et espacement), utilisez les classes de `sf-h-1` à `sf-h-6`.

## Exemple

### Échelle

L'étiquette à gauche montre la classe.

:::example {id="utilities/typography/title-size" label="title-1 … title-12"}
:::

### Comparativement à la taille du texte

Les tailles de police correspondent. `title-5` a un espacement de ligne plus serré.

:::example {id="utilities/typography/title-size-compare" label="text-5 et title-5"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `title-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-title--height-1)` | — |
| `title-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-title--height-2)` | — |
| `title-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-title--height-3)` | — |
| `title-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-title--height-4)` | — |
| `title-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-title--height-5)` | — |
| `title-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-title--height-6)` | — |
| `title-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-title--height-7)` | — |
| `title-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-title--height-8)` | — |
| `title-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-title--height-9)` | — |
| `title-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-title--height-10)` | — |
| `title-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-title--height-11)` | — |
| `title-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-title--height-12)` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-text--size-1` | `var(--sf-b4)` (à partir de `lg` : `var(--sf-b6)` ) |
| `--sf-title--height-1` | `var(--sf-b6)` (à partir de `lg` : `var(--sf-b8)` ) |
| `--sf-text--size-2` | `var(--sf-b6)` (à partir de `lg` : `var(--sf-c0)` ) |
| `--sf-title--height-2` | `var(--sf-b8)` (à partir de `lg` : `var(--sf-c2)` ) |
| `--sf-text--size-3` | `var(--sf-b8)` (à partir de `lg` : `var(--sf-c2)` ) |
| `--sf-title--height-3` | `var(--sf-c0)` (à partir de `lg` : `var(--sf-c4)` ) |
| `--sf-text--size-4` | `var(--sf-c0)` (à partir de `lg` : `var(--sf-c4)` ) |
| `--sf-title--height-4` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c6)` ) |
| `--sf-text--size-5` | `var(--sf-c1)` (à partir de `lg` : `var(--sf-c6)` ) |
| `--sf-title--height-5` | `var(--sf-c3)` (à partir de `lg` : `var(--sf-c8)` ) |
| `--sf-text--size-6` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c8)` ) |
| `--sf-title--height-6` | `var(--sf-c4)` (à partir de `lg` : `var(--sf-d0)` ) |
| `--sf-text--size-7` | `var(--sf-c4)` (à partir de `lg` : `var(--sf-d0)` ) |
| `--sf-title--height-7` | `var(--sf-c6)` (à partir de `lg` : `var(--sf-d2)` ) |
| `--sf-text--size-8` | `var(--sf-c6)` (à partir de `lg` : `var(--sf-d2)` ) |
| `--sf-title--height-8` | `var(--sf-c8)` (à partir de `lg` : `var(--sf-d4)` ) |
| `--sf-text--size-9` | `var(--sf-c8)` (à partir de `lg` : `var(--sf-d4)` ) |
| `--sf-title--height-9` | `var(--sf-d0)` (à partir de `lg` : `var(--sf-d6)` ) |
| `--sf-text--size-10` | `var(--sf-d0)` (à partir de `lg` : `var(--sf-d6)` ) |
| `--sf-title--height-10` | `var(--sf-d2)` (à partir de `lg` : `var(--sf-d9)` ) |
| `--sf-text--size-11` | `var(--sf-d1)` (à partir de `lg` : `var(--sf-d8)` ) |
| `--sf-title--height-11` | `var(--sf-d3)` (à partir de `lg` : `var(--sf-e0)` ) |
| `--sf-text--size-12` | `var(--sf-d2)` (à partir de `lg` : `var(--sf-e0)` ) |
| `--sf-title--height-12` | `var(--sf-d4)` (à partir de `lg` : `var(--sf-e2)` ) |

## Utilisation

Les titres ont des tailles par défaut. `h1` correspond à `title-6`, `h2` correspond à `title-5`, `h3` correspond à `title-3`, `h4` correspond à `title-2` et `h5` et `h6` correspond à `title-1` ( [Échelle de la rubrique](/fr/guide/size-and-type/typography/#échelle-des-titres) ). Choisissez le niveau de titre pour la structure du document. Utilisez `sf-h-1` à travers `sf-h-6` pour lui donner l'apparence d'un autre niveau. `title-*` change seulement la taille de police et la hauteur de ligne, comme dans cette rubrique de bannière:

```html
<h2 class="title-8 weight-bold">Page d'atterrissage</h2>
<p class="sf-h-3">Légende intitulée «Niveau trois»</p>
```

Les jetons `--sf-heading-{N}--size` et `--sf-heading-{N}--height` définissent la taille et la hauteur de la police pour `h1` par `h6`. Surpassez ces jetons dans le thème pour changer de rubriques à travers le projet. Les classes de base `sf-h-1` par `sf-h-6` appliquent le style complet de chaque niveau, y compris la taille, la famille, le poids et l'espacement.

## Limites

- Les classes changent d'apparence uniquement. Utilisez `h1` par `h6` pour identifier les titres pour les lecteurs d'écran.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Taille du texte](/fr/utilities/typography/text-size/)
- [Hauteur de ligne](/fr/utilities/typography/line-height/)
- [Typographie](/fr/guide/size-and-type/typography/)
