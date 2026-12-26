---
title: "Espacement des colonnes"
description: "Définit la distance entre les colonnes en utilisant l'échelle d'espacement."
---

# Espacement des colonnes

Les classes `col-gap-*` définissent `column-gap` à une valeur de l'échelle d'espacement ( `--sf-space-*` ). Utilisez-les pour l'espacement des colonnes dans un bloc multicolonne ( [`layout-col-*`](/fr/utilities/layout-break/column/) ) ou un conteneur de grille ou de flex.

## Exemple

### Échelle

Chaque exemple montre trois colonnes avec un écart différent. La ligne entre colonnes est pour illustration. L'étiquette ci-dessus montre la classe de écart.

:::example {id="utilities/layout-break/column-gap" label="Échelle de l'écart entre les colonnes"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:col-gap-0`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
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

Dans CSS, évadez la barre oblique dans le nom: `var(--sf-space-1\/4)`.

## Utilisation

### Texte multicolonne

```html
<div class="layout-col-2 col-gap-4">
  <!-- paragraphes -->
</div>
```

### Grille et flex

`col-gap-*` ne change que l'écart entre les colonnes. Utilisez `row-gap-*` ou le partage `gap-*` sur les rangées d'espace. Dans la même condition, `col-gap-*` remplace la partie de colonne de `gap-*`. Par exemple, `gap-8 col-gap-2` place les rangées par étape `8` et les colonnes par étape `2`.

```html
<div class="grid grid-col-3 gap-8 col-gap-2">
  <!-- éléments de grille -->
</div>
```

### Largeur de la fenêtre

Un préfixe de point de rupture applique la classe à partir de cette largeur de fenêtre vers le haut.

```html
<div class="layout-col-2 col-gap-2 md:col-gap-6">
  <!-- paragraphes -->
</div>
```

## Limites

- Ces utilitaires ne tracent pas de ligne entre les colonnes.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Colonnes](/fr/utilities/layout-break/column/)
- [Les colonnes de modèle de grille](/fr/utilities/grid/grid-template-columns/)
