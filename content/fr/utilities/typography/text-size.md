---
title: "Taille du texte"
description: "Définit la taille de la police et la hauteur de ligne en utilisant l'échelle de texte."
---

# Taille du texte

Les classes `text-*` définissent la taille de la police et la hauteur de ligne ensemble sur une échelle allant de `text-1/4` à `text-12`. `text-1` correspond au texte du corps normal.

## Exemple

### Échelle textuelle

L'étiquette à gauche montre la classe.

:::example {id="utilities/typography/text-size" label="text-1/4 … text-12"}
:::

### Titre

Pairez `heading` avec `text-1` à travers `text-12` pour utiliser la ligne de direction plus serrée pour cette étape.

:::example {id="utilities/typography/text-size-heading" label="text-6 et text-6 heading"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `text-1/4` | `font-size: var(--sf-text--size-1/4); line-height: var(--sf-text--height-1/4)` | — |
| `text-1/3` | `font-size: var(--sf-text--size-1/3); line-height: var(--sf-text--height-1/3)` | — |
| `text-1/2` | `font-size: var(--sf-text--size-1/2); line-height: var(--sf-text--height-1/2)` | — |
| `text-1` | `font-size: var(--sf-text--size-1); line-height: var(--sf-text--height-1); .text-1.heading { line-height: var(--sf-title--height-1) }` | — |
| `text-2` | `font-size: var(--sf-text--size-2); line-height: var(--sf-text--height-2); .text-2.heading { line-height: var(--sf-title--height-2) }` | — |
| `text-3` | `font-size: var(--sf-text--size-3); line-height: var(--sf-text--height-3); .text-3.heading { line-height: var(--sf-title--height-3) }` | — |
| `text-4` | `font-size: var(--sf-text--size-4); line-height: var(--sf-text--height-4); .text-4.heading { line-height: var(--sf-title--height-4) }` | — |
| `text-5` | `font-size: var(--sf-text--size-5); line-height: var(--sf-text--height-5); .text-5.heading { line-height: var(--sf-title--height-5) }` | — |
| `text-6` | `font-size: var(--sf-text--size-6); line-height: var(--sf-text--height-6); .text-6.heading { line-height: var(--sf-title--height-6) }` | — |
| `text-7` | `font-size: var(--sf-text--size-7); line-height: var(--sf-text--height-7); .text-7.heading { line-height: var(--sf-title--height-7) }` | — |
| `text-8` | `font-size: var(--sf-text--size-8); line-height: var(--sf-text--height-8); .text-8.heading { line-height: var(--sf-title--height-8) }` | — |
| `text-9` | `font-size: var(--sf-text--size-9); line-height: var(--sf-text--height-9); .text-9.heading { line-height: var(--sf-title--height-9) }` | — |
| `text-10` | `font-size: var(--sf-text--size-10); line-height: var(--sf-text--height-10); .text-10.heading { line-height: var(--sf-title--height-10) }` | — |
| `text-11` | `font-size: var(--sf-text--size-11); line-height: var(--sf-text--height-11); .text-11.heading { line-height: var(--sf-title--height-11) }` | — |
| `text-12` | `font-size: var(--sf-text--size-12); line-height: var(--sf-text--height-12); .text-12.heading { line-height: var(--sf-title--height-12) }` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-text--size-1/4` | `0.625rem` (à partir de `lg` : `var(--sf-b0)` ) |
| `--sf-text--height-1/4` | `0.75rem` (à partir de `lg` : `var(--sf-b2)` ) |
| `--sf-text--size-1/3` | `0.75rem` (à partir de `lg` : `var(--sf-b2)` ) |
| `--sf-text--height-1/3` | `1rem` (à partir de `lg` : `var(--sf-b6)` ) |
| `--sf-text--size-1/2` | `0.75rem` (à partir de `lg` : `0.875rem` ) |
| `--sf-text--height-1/2` | `1rem` (à partir de `lg` : `1.25rem` ) |
| `--sf-text--size-1` | `var(--sf-b4)` (à partir de `lg` : `var(--sf-b6)` ) |
| `--sf-text--height-1` | `var(--sf-c0)` (à partir de `lg` : `var(--sf-c2)` ) |
| `--sf-text--size-2` | `var(--sf-b6)` (à partir de `lg` : `var(--sf-c0)` ) |
| `--sf-text--height-2` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c4)` ) |
| `--sf-text--size-3` | `var(--sf-b8)` (à partir de `lg` : `var(--sf-c2)` ) |
| `--sf-text--height-3` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c8)` ) |
| `--sf-text--size-4` | `var(--sf-c0)` (à partir de `lg` : `var(--sf-c4)` ) |
| `--sf-text--height-4` | `var(--sf-c4)` (à partir de `lg` : `var(--sf-d0)` ) |
| `--sf-text--size-5` | `var(--sf-c1)` (à partir de `lg` : `var(--sf-c6)` ) |
| `--sf-text--height-5` | `var(--sf-c6)` (à partir de `lg` : `var(--sf-d2)` ) |
| `--sf-text--size-6` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c8)` ) |
| `--sf-text--height-6` | `var(--sf-c8)` (à partir de `lg` : `var(--sf-d3)` ) |
| `--sf-text--size-7` | `var(--sf-c4)` (à partir de `lg` : `var(--sf-d0)` ) |
| `--sf-text--height-7` | `var(--sf-d0)` (à partir de `lg` : `var(--sf-d5)` ) |
| `--sf-text--size-8` | `var(--sf-c6)` (à partir de `lg` : `var(--sf-d2)` ) |
| `--sf-text--height-8` | `var(--sf-d2)` (à partir de `lg` : `var(--sf-d8)` ) |
| `--sf-text--size-9` | `var(--sf-c8)` (à partir de `lg` : `var(--sf-d4)` ) |
| `--sf-text--height-9` | `var(--sf-d3)` (à partir de `lg` : `var(--sf-e0)` ) |
| `--sf-text--size-10` | `var(--sf-d0)` (à partir de `lg` : `var(--sf-d6)` ) |
| `--sf-text--height-10` | `var(--sf-d5)` (à partir de `lg` : `var(--sf-e2)` ) |
| `--sf-text--size-11` | `var(--sf-d1)` (à partir de `lg` : `var(--sf-d8)` ) |
| `--sf-text--height-11` | `var(--sf-d6)` (à partir de `lg` : `var(--sf-e3)` ) |
| `--sf-text--size-12` | `var(--sf-d2)` (à partir de `lg` : `var(--sf-e0)` ) |
| `--sf-text--height-12` | `var(--sf-d8)` (à partir de `lg` : `var(--sf-e5)` ) |
| `--sf-title--height-1` | `var(--sf-b6)` (à partir de `lg` : `var(--sf-b8)` ) |
| `--sf-title--height-2` | `var(--sf-b8)` (à partir de `lg` : `var(--sf-c2)` ) |
| `--sf-title--height-3` | `var(--sf-c0)` (à partir de `lg` : `var(--sf-c4)` ) |
| `--sf-title--height-4` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c6)` ) |
| `--sf-title--height-5` | `var(--sf-c3)` (à partir de `lg` : `var(--sf-c8)` ) |
| `--sf-title--height-6` | `var(--sf-c4)` (à partir de `lg` : `var(--sf-d0)` ) |
| `--sf-title--height-7` | `var(--sf-c6)` (à partir de `lg` : `var(--sf-d2)` ) |
| `--sf-title--height-8` | `var(--sf-c8)` (à partir de `lg` : `var(--sf-d4)` ) |
| `--sf-title--height-9` | `var(--sf-d0)` (à partir de `lg` : `var(--sf-d6)` ) |
| `--sf-title--height-10` | `var(--sf-d2)` (à partir de `lg` : `var(--sf-d9)` ) |
| `--sf-title--height-11` | `var(--sf-d3)` (à partir de `lg` : `var(--sf-e0)` ) |
| `--sf-title--height-12` | `var(--sf-d4)` (à partir de `lg` : `var(--sf-e2)` ) |

Échapper la barre oblique dans CSS: `var(--sf-text--size-1\/4)`.

## Utilisation

Échelle de texte :

| Classe | Cas d'utilisation |
|:---|:---|
| `text-1/4` … `text-1/2` | petites étiquettes, compteurs et notes de bas de page |
| `text-1` | texte du corps |
| `text-2` … `text-4` | grand texte et sous-positions |
| `text-5` … `text-8` | rubriques |
| `text-9` … `text-12` | grandes rubriques et nombres sur les rives |

Régler la taille de la police, la hauteur de ligne et le poids ensemble pour les rubriques:

```html
<h2 class="text-6 heading weight-bold">Titre de la section</h2>
<p class="text-1">Texte du paragraphe ordinaire.</p>
<span class="text-1/2 color-on-surface-variant">Légende</span>
```

Pour modifier l'échelle sur tout le projet, remplacez `--sf-text--size-*` et `--sf-text--height-*` dans le thème.

## Limites

- `text-*` n'a pas de préfixe de largeur d'écran. Il n'y a pas de classe `md:text-6`.
- `text-1/3` et `text-1/2` ont des tailles de police et des hauteurs de ligne identiques.
- `text-*` et `line-*` définissent `line-height` dans le même calque en cascade. Lorsque combiné, la règle ultérieure gagne.

## Voir aussi

- [Taille des titres](/fr/utilities/typography/title-size/)
- [Hauteur de ligne](/fr/utilities/typography/line-height/)
- [Typographie](/fr/guide/size-and-type/typography/)
- [Échelle de taille](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive)
