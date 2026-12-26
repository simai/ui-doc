---
title: "Hauteur de ligne"
description: "Définit la hauteur de ligne en utilisant un multiplicateur de taille de police ou une valeur d'échelle."
---

# Hauteur de ligne

Les classes `line-*` définissent la hauteur de ligne. Des valeurs nommées comme `line-tight` et `line-relaxed` multiplient la taille de la police. Les valeurs numériques de `line-1` à `line-12` sélectionnent une étape sur l'échelle de texte. Utilisez un espacement plus serré dans les titres et plus d'espace dans les paragraphes longs.

## Exemple

### Multiplicateur

Échelle de hauteur de ligne avec la taille de la police. L'arrière-plan montre la hauteur de ligne.

:::example {id="utilities/typography/line-height" label="line-none … line-loose"}
:::

### Échelle

Une étape d'échelle définit une hauteur de ligne indépendante de la taille de la police de l'élément.

:::example {id="utilities/typography/line-height-scale" label="line-1/2 … line-8"}
:::

### Largeur de l'écran

Redimensionner la fenêtre. À `md` et plus large les lignes se déplacent plus loin.

:::example {id="utilities/typography/line-height-responsive" label="line-tight md:line-loose"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `line-1/4` | `line-height: var(--sf-text--height-1/4)` | — |
| `line-1/3` | `line-height: var(--sf-text--height-1/3)` | — |
| `line-1/2` | `line-height: var(--sf-text--height-1/2)` | — |
| `line-1` | `line-height: var(--sf-text--height-1)` | — |
| `line-2` | `line-height: var(--sf-text--height-2)` | — |
| `line-3` | `line-height: var(--sf-text--height-3)` | — |
| `line-4` | `line-height: var(--sf-text--height-4)` | — |
| `line-5` | `line-height: var(--sf-text--height-5)` | — |
| `line-6` | `line-height: var(--sf-text--height-6)` | — |
| `line-7` | `line-height: var(--sf-text--height-7)` | — |
| `line-8` | `line-height: var(--sf-text--height-8)` | — |
| `line-9` | `line-height: var(--sf-text--height-9)` | — |
| `line-10` | `line-height: var(--sf-text--height-10)` | — |
| `line-11` | `line-height: var(--sf-text--height-11)` | — |
| `line-12` | `line-height: var(--sf-text--height-12)` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/). Les préfixes de largeur d'écran sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état ne sont pas disponibles. Exemple : `sm:line-1/4`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-text--height-1/4` | `0.75rem` (à partir de `lg` : `var(--sf-b2)` ) |
| `--sf-text--height-1/3` | `1rem` (à partir de `lg` : `var(--sf-b6)` ) |
| `--sf-text--height-1/2` | `1rem` (à partir de `lg` : `1.25rem` ) |
| `--sf-text--height-1` | `var(--sf-c0)` (à partir de `lg` : `var(--sf-c2)` ) |
| `--sf-text--height-2` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c4)` ) |
| `--sf-text--height-3` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c8)` ) |
| `--sf-text--height-4` | `var(--sf-c4)` (à partir de `lg` : `var(--sf-d0)` ) |
| `--sf-text--height-5` | `var(--sf-c6)` (à partir de `lg` : `var(--sf-d2)` ) |
| `--sf-text--height-6` | `var(--sf-c8)` (à partir de `lg` : `var(--sf-d3)` ) |
| `--sf-text--height-7` | `var(--sf-d0)` (à partir de `lg` : `var(--sf-d5)` ) |
| `--sf-text--height-8` | `var(--sf-d2)` (à partir de `lg` : `var(--sf-d8)` ) |
| `--sf-text--height-9` | `var(--sf-d3)` (à partir de `lg` : `var(--sf-e0)` ) |
| `--sf-text--height-10` | `var(--sf-d5)` (à partir de `lg` : `var(--sf-e2)` ) |
| `--sf-text--height-11` | `var(--sf-d6)` (à partir de `lg` : `var(--sf-e3)` ) |
| `--sf-text--height-12` | `var(--sf-d8)` (à partir de `lg` : `var(--sf-e5)` ) |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

Échapper la barre oblique dans CSS: `var(--sf-text--height-1\/4)`.

## Utilisation

| Classe | Multiplicateur | Cas d'utilisation |
|:---|:---|:---|
| `line-none` | 1 | ligne unique, y compris les icônes, les numéros et les boutons |
| `line-tight` | 1,25 | grandes rubriques |
| `line-snug` | 1,375 | Sous-positions |
| `line-normal` | 1,5 | texte du corps |
| `line-relaxed` | 1,625 | longs paragraphes |
| `line-loose` | 2 | texte et légendes à distance avec place supplémentaire |

La classe de taille `text-*` définit la hauteur de ligne avec la taille de la police. Une étape `line-*` avec le même nombre donne la même hauteur de ligne que `text-*`.

```html
<h1 class="text-10 line-tight">Rubrique multiligne</h1>
<p class="line-relaxed measure">Le paragraphe de l'article long...</p>
```

## Limites

- `text-*` et `line-*` définissent `line-height` dans la même couche de cascade. À la même spécificité, la règle finale gagne. Pour des positions étroitement espacées, utilisez `title-*` ou `text-* heading`.
- Certaines étapes d'échelle coïncident. `line-1/3` et `line-1/2` partagent une hauteur de ligne et `line-2` et `line-3` partagent une autre.

## Voir aussi

- [Taille du texte](/fr/utilities/typography/text-size/)
- [Taille des titres](/fr/utilities/typography/title-size/)
- [Typographie](/fr/guide/size-and-type/typography/)
