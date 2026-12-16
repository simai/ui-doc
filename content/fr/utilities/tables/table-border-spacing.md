---
title: "Bordures et espacement des cellules"
description: "Fusionner les bords des cellules adjacentes ou les séparer et établir l'espace entre elles."
---

# Bordures et espacement des cellules

Utilisez `border-collapse` ou `border-separate` pour choisir si les cellules adjacentes partagent une bordure. Utilisez `border-spacing-*` pour définir l'écart sur l'échelle d'espacement. Choisissez les bordures partagées pour une grille continue ou des bordures séparées pour les cellules délimitées individuellement avec des écarts.

## Exemple

### Bordures fusionnées et séparées

Chaque cellule a une bordure. Avec `border-collapse`, les bordures adjacentes se fusionnent en une ligne. Avec `border-separate`, chaque cellule garde sa propre bordure.

:::example {id="utilities/tables/table-border-spacing" label="border-collapse et border-separate"}
:::

### Échelle d'espacement

Chaque tableau montre une étape sur l'échelle d'espacement. Sa classe apparaît en dessous.

:::example {id="utilities/tables/table-border-spacing-scale" label="Échelle de border-spacing"}
:::

### Espacement sur un seul axe

`border-spacing-x-*` sépare les colonnes et `border-spacing-y-*` sépare les lignes.

:::example {id="utilities/tables/table-border-spacing-axis" label="border-spacing-x et border-spacing-y"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `border-collapse` | `border-collapse: collapse` | — |
| `border-separate` | `border-collapse: separate` | — |
| `border-spacing-{value}` | `border-spacing: var(--sf-space-{value})` | `0`, `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-x-0` | `border-spacing: var(--sf-space-0) 0` | — |
| `border-spacing-y-0` | `border-spacing: 0 var(--sf-space-0)` | — |
| `border-spacing-x-{value}` | `border-spacing: var(--sf-space-{value}) 0` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |
| `border-spacing-y-{value}` | `border-spacing: 0 var(--sf-space-{value})` | `1/4`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8` |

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

Échapper la barre oblique dans CSS comme dans `var(--sf-space-1\/4)`.

## Utilisation

L'espacement cellulaire nécessite des bordures séparées. Combinez `border-spacing-*` avec `border-separate` :

```html
<table class="border-separate border-spacing-2">…</table>
```

Lorsqu'une page contient un tableau avec la classe décrite dans [Styles de tableau par défaut](/fr/utilities/tables/tables-default-parameters/), tous les éléments `table` sur cette page reçoivent `border-collapse: collapse`. Utilisez `border-separate` pour changer un tableau vers des bordures séparées.

L'espacement cellulaire suit la même échelle que la marge intérieure et les marges. Les étapes augmentent sur des écrans plus larges :

| Classe | Sous `lg` | À `lg` et au-dessus |
| :--- | ---: | ---: |
| `border-spacing-0` | 0 | 0 |
| `border-spacing-1/4` | 4px | 4px |
| `border-spacing-1/3` | 8px | 8px |
| `border-spacing-1/2` | 8px | 12px |
| `border-spacing-1` | 12px | 16px |
| `border-spacing-2` | 16px | 20px |
| `border-spacing-3` | 16px | 24px |
| `border-spacing-4` | 24px | 32px |
| `border-spacing-5` | 32px | 40px |
| `border-spacing-6` | 32px | 48px |
| `border-spacing-7` | 40px | 56px |
| `border-spacing-8` | 48px | 64px |

Ces valeurs supposent `1rem = 16px`.

## Limites

- `border-spacing-x-*` fixe l'espacement horizontal et réinitialise l'espacement vertical à zéro. `border-spacing-y-*` fait l'inverse. Si vous appliquez `border-spacing-x-4 border-spacing-y-2`, une seule classe prend effet. Pour définir différents écarts sur chaque axe, écrivez une déclaration `border-spacing`.
- Sous `lg`, chacune de ces paires produit le même espacement : `1/3` et `1/2`, `2` et `3` et `5` et `6`.
- Ces classes s'appliquent aux tables et aux éléments avec `display: table` ou `inline-table`.
- Ces familles de utilitaires n'ont pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Bordures du tableau](/fr/utilities/tables/table-border/)
- [Styles de tableau par défaut](/fr/utilities/tables/tables-default-parameters/)
- [Disposition du tableau](/fr/utilities/tables/table-layout/)
