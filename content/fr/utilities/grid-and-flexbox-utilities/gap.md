---
title: "Espacement entre les éléments"
description: "Définissez les écarts entre les éléments de grille ou de Flexbox en utilisant l'échelle d'espacement Framework."
---

# Espacement entre les éléments

Les classes `gap-*`, `col-gap-*` et `row-gap-*` définissent des écarts entre les éléments flex ou grid sur les deux axes ou sur un axe en utilisant l'échelle d'espacement. Utilisez-les à la place des marges d'articles pour ajouter de l'espace uniquement entre voisins et garder les bords du conteneur clair.

## Exemple

### Échelle

La grille comporte quatre colonnes et deux rangées. L'étiquette ci-dessus montre la classe de conteneur.

:::example {id="utilities/grid-and-flexbox-utilities/gap" label="gap-0 … gap-8"}
:::

### Axes

`col-gap-*` définit l'écart entre les colonnes et `row-gap-*` établit l'écart entre les lignes. Combinez-vous avec `gap-*` pour surpasser un axe. Les écarts fonctionnent de la même manière dans un conteneur flexible d'emballage.

:::example {id="utilities/grid-and-flexbox-utilities/gap-axes" label="col-gap-4, row-gap-4, gap-1 col-gap-6 et un conteneur flexible"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. Les écarts augmentent de `md` et de nouveau de `lg`.

:::example {id="utilities/grid-and-flexbox-utilities/gap-responsive" label="gap-1/4 md:gap-2 lg:gap-6"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `gap-{value}` | `gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-x-{value}` | `column-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `gap-y-{value}` | `row-gap: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

Pour les noms de classe précédents dans ce module et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:gap-0`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes utilisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et réglage de thème qui l'utilise. Définissez le jeton dans le thème de votre projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/) pour la liste complète.

| Variable | Valeur par défaut |
| :--- | :--- |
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

Échapper la barre oblique dans le sélecteur de classe CSS comme `var(--sf-space-1\/4)`.

## Utilisation

### Échelle

L'échelle utilise les jetons `--sf-space-*`. La plupart des étapes augmentent de `lg` vers le haut.

| Classe | Sous `lg` | À partir de `lg` |
| :--- | ---: | ---: |
| `gap-0` | 0 | 0 |
| `gap-1/4` | 4px | 4px |
| `gap-1/3` | 8px | 8px |
| `gap-1/2` | 8px | 12px |
| `gap-1` | 12px | 16px |
| `gap-2` | 16px | 20px |
| `gap-3` | 16px | 24px |
| `gap-4` | 24px | 32px |
| `gap-5` | 32px | 40px |
| `gap-6` | 32px | 48px |
| `gap-7` | 40px | 64px |
| `gap-8` | 48px | 80px |

Les valeurs affichées supposent `1rem = 16px`. En dessous de `lg`, les étapes adjacentes ont des valeurs égales dans ces paires : `1/3` et `1/2`, `2` et `3`, `5` et `6`.

### Espacement général et réglages par axe

Dans la même condition, la classe spécifique à l'axe a priorité. Avec `gap-1 col-gap-6`, l'écart de rangée est l'étape `1` et l'écart de colonne est l'étape `6`, indépendamment de l'ordre de classe. Évitez de définir des valeurs différentes pour le même axe, comme dans `col-gap-2 col-gap-6`.

```html
<div class="grid grid-col-3 gap-2 row-gap-4">
  <!-- écart entre les colonnes à l'étape 2, écart entre les rangées à l'étape 4 -->
</div>
```

### Alias

- `g-*` est équivalent à `gap-*`.
- `gap-x-*` et `g-x-*` sont équivalents à `col-gap-*`.
- `gap-y-*` et `g-y-*` sont équivalents à `row-gap-*`.

Utilisez `gap-*`, `col-gap-*` et `row-gap-*` dans le balisage.

## Limites

- Les écarts apparaissent uniquement entre les éléments. Utilisez les classes de espacement intérieur `p-*` pour l'espace autour des bords du conteneur.
- L'échelle n'a pas de valeurs négatives. Les écarts restent les mêmes indépendamment de la direction d'écriture, y compris avec `dir="rtl"`.
- `col-gap-*` définit `column-gap`, qui contrôle également l'espace entre les colonnes dans le texte multicolonne.

## Voir aussi

- [Définition des colonnes de la grille](/fr/utilities/grid/grid-template-columns/)
- [Retour à la ligne des éléments flexibles](/fr/utilities/flex/flex-wrap/)
- [Espacement](/fr/guide/size-and-type/spacing/)
