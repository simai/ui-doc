---
title: "Alternance des lignes et des colonnes"
description: "Ombragez chaque ligne ou colonne pour aider les lecteurs à suivre les données."
---

# Alternance des lignes et des colonnes

`table-stripe` nuances de corps à nombres impairs. `table-stripe-col` nuances de colonnes à nombres pairs. Utilisez-les dans des tables longues ou larges où les lecteurs peuvent facilement perdre leur place.

## Exemple

La table de gauche a des rangées rayées. La table de droite a des colonnes rayées.

:::example {id="utilities/tables/tables-alternating-rows-and-columns" label="table-stripe et table-stripe-col"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `table-stripe` | `.table-stripe > tbody > tr:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr:nth-of-type(odd):hover > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe > tbody > tr[aria-selected=true]:nth-of-type(odd) > * { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |
| `table-stripe-col` | `.table-stripe-col > :not(caption) > tr > :nth-child(2n) { --sf-table-accent-bg: var(--sf-table-stripe-bg); color: var(--sf-table-stripe-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr:hover > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table-stripe-col > tbody > tr[aria-selected=true] > :nth-child(2n) { --sf-table-accent-bg: var(--sf-surface-state-active); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-table-stripe-bg` | Définie par le thème |
| `--sf-table-stripe-color` | Définie par le thème |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-surface-state-active` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |

## Utilisation

Appliquez ces classes sur le tableau à côté de `table`. La classe `table` peint le fond de la cellule et les classes de bande changent sa variable.

```html
<table class="table table-stripe">…</table>
```

| Classe | Cellules ombragées |
| :--- | :--- |
| `table-stripe` | Première, troisième, cinquième et suivantes lignes impaires `tbody`. L'en-tête reste sans ombre. |
| `table-stripe-col` | Deuxième, quatrième et colonnes suivantes, même dans chaque rangée, y compris l'en-tête |

`--sf-table-stripe-bg` définit le fond de bande. Par défaut, `var(--sf-surface-state-hover)`, est une superposition de hover à 4%. `--sf-table-stripe-color` définit la couleur du texte. Le fond translucide fonctionne sur n'importe quelle surface dans l'un ou l'autre des thèmes.

## Limites

- Les bandes surchargent `table-active` sur une ligne et utilisent la même couleur. Voir [Lignes et cellules actives](/fr/utilities/tables/tables-active-rows-and-cells/).
- Le comptage des lignes commence dans chaque `tbody`.
- Il n'y a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Lignes et cellules actives](/fr/utilities/tables/tables-active-rows-and-cells/)
- [Styles de tableau par défaut](/fr/utilities/tables/tables-default-parameters/)
