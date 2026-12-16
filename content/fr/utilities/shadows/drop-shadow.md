---
title: "Ombre portée"
description: "Faites fondre une ombre qui suit la forme visible d'une icône, d'une image transparente ou d'un texte."
---

# Ombre portée

Les classes `drop-shadow-{level}` dessinent une ombre d’élévation avec le filtre `drop-shadow()`. L’ombre épouse la silhouette visible de l’élément. Utilisez-les pour les icônes, les SVG et les images transparentes. Pour un bloc, préférez une [ombre d'élément](/fr/utilities/shadows/element-shadow/).

## Exemple

### Quatre rôles de surface

Chaque échantillon présente sa classe d'ombre en dessous.

:::example {id="utilities/shadows/drop-shadow" label="drop-shadow-flat … drop-shadow-modal"}
:::

### Ombres portées et ombres de boîte

`shadow-overlay` fonde une ombre rectangulaire. `drop-shadow-overlay` suit la forme.

:::example {id="utilities/shadows/drop-shadow-compare" label="shadow-overlay et drop-shadow-overlay"}
:::

### Au survol

Avec `hover:`, l'ombre change sur le survol. Déplacez le pointeur sur l'étoile.

:::example {id="utilities/shadows/drop-shadow-hover" label="hover:drop-shadow-overlay"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `drop-shadow-flat` | `box-shadow: none; filter: none` | — |
| `drop-shadow-raised` | `box-shadow: none; filter: drop-shadow(0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-overlay` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color))` | — |
| `drop-shadow-modal` | `box-shadow: none; filter: drop-shadow(0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color)) drop-shadow(0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color))` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:drop-shadow-flat`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Utilisation

Ces classes utilisent les mêmes niveaux que [ombres d'éléments](/fr/utilities/shadows/element-shadow/). La classe `drop-shadow-flat` supprime l'ombre. Utilisez `drop-shadow-raised`, `drop-shadow-overlay` et `drop-shadow-modal` pour les éléments surélevés, les superpositions et modaux. Chaque couche d'ombre utilise un `drop-shadow()` séparé avec l'une des deux couleurs thématiques, `--sf-shadow-key-color` et `--sf-shadow-ambient-color`.

```html
<img class="drop-shadow-raised" src="/images/product.png" alt="Casques">
<svg class="drop-shadow-overlay color-primary" aria-hidden="true">…</svg>
```

## Limites

- La classe retire `box-shadow` de l’élément. On ne peut donc pas associer une ombre portée à une ombre de boîte sur le même élément.
- La classe définit `filter`, en surprenant d'autres filtres sur le même élément.
- Cette famille n'a pas de préfixes de largeur de la fenêtre.

## Voir aussi

- [Ombre de la boîte](/fr/utilities/shadows/element-shadow/)
- [Surfaces et ombres](/fr/guide/colour/elevation/)
