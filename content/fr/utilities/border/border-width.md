---
title: "Épaisseur de bordure"
description: "Définissez une largeur de bordure de 0 à 10 pixels sur l'ensemble de l'élément, un axe ou un côté."
---

# Épaisseur de bordure

Les classes `border-{n}` définissent `border-width` pour tous les côtés, un axe ou un côté. Utilisez `border-0`, `border-1` et `border-2` pour les bordures et lignes d'interface standard. Les étapes `3` à travers `10` sont disponibles pour des cas particuliers tels que les bordures décoratives.

## Exemple

### Échelle

Chaque échantillon énumère sa classe de largeur en dessous.

:::example {id="utilities/border/border-width" label="border-0 … border-10"}
:::

### Côtés et axes

Une classe latérale ne fixe la largeur qu'un côté.

:::example {id="utilities/border/border-width-sides" label="Largeurs latérales et axes"}
:::

### Largeur de la fenêtre

Un préfixe de viewport applique la classe au point de rupture spécifié et au-dessus. Redimensionner l'aperçu : la bande commence sans bordure, obtient une bordure mince à `md` et une bordure épaisse à `xl`. Sur les écrans étroits la carte a des lignes supérieures et inférieures. De `sm`, il a une bordure de tous les côtés.

:::example {id="utilities/border/border-width-responsive" label="Épaisseur selon la largeur de la fenêtre"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `border-1` | `border-width: var(--sf-line--border)` | — |
| `border-2` | `border-width: var(--sf-line--indicator)` | — |
| `border-{value}` | `border-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-10` | `border-width: var(--sf-b0)` | — |
| `border-0` | `border-width: var(--sf-0)` | — |
| `border-top-1` | `border-top-width: var(--sf-line--border)` | — |
| `border-top-2` | `border-top-width: var(--sf-line--indicator)` | — |
| `border-top-{value}` | `border-top-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-top-10` | `border-top-width: var(--sf-b0)` | — |
| `border-top-0` | `border-top-width: var(--sf-0)` | — |
| `border-inline-end-1` | `border-inline-end-width: var(--sf-line--border)` | — |
| `border-inline-end-2` | `border-inline-end-width: var(--sf-line--indicator)` | — |
| `border-inline-end-{value}` | `border-inline-end-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-end-10` | `border-inline-end-width: var(--sf-b0)` | — |
| `border-inline-end-0` | `border-inline-end-width: var(--sf-0)` | — |
| `border-bottom-1` | `border-bottom-width: var(--sf-line--border)` | — |
| `border-bottom-2` | `border-bottom-width: var(--sf-line--indicator)` | — |
| `border-bottom-{value}` | `border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-bottom-10` | `border-bottom-width: var(--sf-b0)` | — |
| `border-bottom-0` | `border-bottom-width: var(--sf-0)` | — |
| `border-inline-start-1` | `border-inline-start-width: var(--sf-line--border)` | — |
| `border-inline-start-2` | `border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-inline-start-{value}` | `border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-inline-start-10` | `border-inline-start-width: var(--sf-b0)` | — |
| `border-inline-start-0` | `border-inline-start-width: var(--sf-0)` | — |
| `border-x-1` | `border-inline-end-width: var(--sf-line--border); border-inline-start-width: var(--sf-line--border)` | — |
| `border-x-2` | `border-inline-end-width: var(--sf-line--indicator); border-inline-start-width: var(--sf-line--indicator)` | — |
| `border-x-{value}` | `border-inline-end-width: var(--sf-a{value}); border-inline-start-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-x-10` | `border-inline-end-width: var(--sf-b0); border-inline-start-width: var(--sf-b0)` | — |
| `border-x-0` | `border-inline-end-width: var(--sf-0); border-inline-start-width: var(--sf-0)` | — |
| `border-y-1` | `border-top-width: var(--sf-line--border); border-bottom-width: var(--sf-line--border)` | — |
| `border-y-2` | `border-top-width: var(--sf-line--indicator); border-bottom-width: var(--sf-line--indicator)` | — |
| `border-y-{value}` | `border-top-width: var(--sf-a{value}); border-bottom-width: var(--sf-a{value})` | `3`, `4`, `5`, `6`, `7`, `8`, `9` |
| `border-y-10` | `border-top-width: var(--sf-b0); border-bottom-width: var(--sf-b0)` | — |
| `border-y-0` | `border-top-width: var(--sf-0); border-bottom-width: var(--sf-0)` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:border-1`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Utilisation

### Échelle

| Classe | Largeur à `1rem = 16px` |
| :--- | :--- |
| `border-0` | 0 |
| `border-1` jusqu'à `border-9` | 1px à 9px en 1px |
| `border-10` | 10px |

L'échelle utilise `rem` et grandit avec la taille de la police racine.

### Côtés

| Modèle | Parties touchées |
| :--- | :--- |
| `border-top-{n}`, `border-bottom-{n}` | La partie supérieure ou inférieure |
| `border-inline-start-{n}`, `border-inline-end-{n}` | Latitude au début ou à la fin de la ligne |
| `border-x-{n}` | Les deux côtés de l’axe horizontal |
| `border-y-{n}` | Les faces supérieure et inférieure |

### Couleur et style

Le noyau donne à tous les éléments un style de bordure solide, donc l'application d'une classe de largeur dessine immédiatement une ligne. La bordure utilise la couleur du texte jusqu'à ce que vous appliquiez une classe [couleur de bordure](/fr/utilities/border/border-color/).

```html
<div class="border-1 border-outline-variant radius-surface p-3">Carte</div>
<h2 class="border-bottom-2 border-primary">Chapitre</h2>
<blockquote class="border-inline-start-4 border-tertiary p-x-3">Cotation</blockquote>
```

### Classe de bordure Core

`border` définit la largeur, la couleur et le style ensemble : `border: var(--sf-px) var(--sf-outline-variant) solid`. Ceci dessine une bordure solide d'un pixel dans la couleur du bord de surface, adapté pour les cartes et les panneaux. La largeur utilise `--sf-px` et reste fixe à mesure que la taille de la police de racine change. La classe prend en charge les préfixes `sm:`, `md:`, `lg:` et `xl:` et le préfixe d'état `hover:`.

Retirez une bordure avec `border-none` de la famille [style bordure](/fr/utilities/border/border-style/). Il définit `border-style: none` et n'a pas de préfixe. Pour limiter une bordure à des écrans étroits, utilisez un préfixe sur `border` lui-même.

```html
<div class="border radius-surface p-3">Carte avec bordure</div>
<div class="md:border p-3">Bordure depuis md vers le haut</div>
```

## Limites

- Les côtés horizontaux utilisent des noms logiques : `inline-start` et `inline-end` switch sizes dans l'écriture de droite à gauche. Pour les navigateurs sans support logique de propriété, la version définit des côtés physiques basés sur un ancêtre `dir="rtl"` attribut.
- Le noyau définit `box-sizing: border-box`, donc la bordure compte vers la taille de l'élément. Une bordure plus épaisse laisse moins de place pour le contenu.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Couleur de la bordure](/fr/utilities/border/border-color/)
- [Style de bordure](/fr/utilities/border/border-style/)
- [Rayon des angles](/fr/utilities/border/border-radius/)
- [Bordures](/fr/guide/size-and-type/borders-and-radii/#bordures)
