---
title: "Lignes et cellules actives"
description: "Mettre en évidence la ligne ou la cellule sélectionnée et la ligne sous le pointeur."
---

# Lignes et cellules actives

`table-active` donne une ligne ou une cellule le fond de sélection. `table-hover` met en évidence la ligne sous le pointeur. Utilisez-les dans les tables où les utilisateurs cliquent sur une ligne pour la sélectionner ou l'ouvrir.

## Exemple

### Ligne et cellule sélectionnées

L'application de `table-active` sur un `tr` met en évidence la ligne. L'application de `td` met en évidence une cellule.

:::example {id="utilities/tables/tables-active-rows-and-cells" label="table-active sur une ligne et sur une cellule"}
:::

### Ligne sous le pointeur

Déplacez le pointeur sur une ligne dans le tableau avec `table-hover`.

:::example {id="utilities/tables/tables-active-rows-and-cells-hover" label="table-hover"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `table-active` | `--sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg); .table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; tr.table-active > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }` | — |
| `table-stripe` | `:is(.table-stripe, .table-stripe-col) > :not(caption) > tr.table-active > :nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; :is(.table-stripe, .table-stripe-col) > :not(caption) > tr > .table-active:nth-child(n) { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr.table-active:nth-of-type(odd) > :nth-child(n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` (`.table-stripe-col > :not(caption) > tr.table-active > :nth-child(2n)`) | `--sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg)` | — |
| `table-hover` | `.table-hover > tbody > tr:hover > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-hover.table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-table-active-bg` | Définie par le thème |
| `--sf-table-active-color` | Définie par le thème |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-px` | `1px` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-table-hover-bg` | Définie par le thème |
| `--sf-table-hover-color` | Définie par le thème |

## Utilisation

Les deux classes travaillent à l'intérieur d'un tableau avec la classe `table`. Cette classe peint l'arrière-plan de la cellule, tandis que les classes de mise en évidence changent sa variable `--sf-table-accent-bg`.

```html
<table class="table table-hover">
  <tbody>
    <tr class="table-active" aria-selected="true">…</tr>
    <tr>…</tr>
  </tbody>
</table>
```

Appliquez `table-hover` sur le tableau pour mettre en évidence les lignes `tbody` sur le survol. L'en-tête reste le même. Appliquez `table-active` sur la ligne ou la cellule actuellement sélectionnée.

Ces variables de tableau définissent les couleurs :

| Variable | Valeur dans la classe `table` |
| :--- | :--- |
| `--sf-table-active-bg` | `var(--sf-surface-state-select)` |
| `--sf-table-active-color` | `var(--sf-on-surface)` |
| `--sf-table-hover-bg` | `var(--sf-surface-state-hover)` |
| `--sf-table-hover-color` | `var(--sf-on-surface)` |

## Limites

- Le fond de sélection correspond au fond de bande dans [Alternance des lignes et des colonnes](/fr/utilities/tables/tables-alternating-rows-and-columns/), donc une ligne sélectionnée ressemble à une bande. Les bandes et les points saillants fixent également le fond sur les cellules, en surprenant `table-active` sur une ligne. Appliquez `table-active` directement sur les cellules de ces tableaux.
- Le fait de mettre en évidence communique visuellement la sélection. Exposez-la aussi aux lecteurs d'écran, par exemple avec `aria-selected="true"` dans un tableau avec le rôle `grid`.
- Il n'y a pas de point de rupture ou de préfixes d'état. `table-hover` répond directement au pointeur.

## Voir aussi

- [Alternance des lignes et des colonnes](/fr/utilities/tables/tables-alternating-rows-and-columns/)
- [Styles de tableau par défaut](/fr/utilities/tables/tables-default-parameters/)
