---
title: "Tableau encadré"
description: "Encadrez un tableau avec des angles arrondis, un défilement horizontal, des séparateurs entre cellules et un fond coloré pour l’en-tête."
---

# Tableau encadré

Appliquez `table-frame` sur l'enveloppeur de tableau. Il arronde les coins, ajoute des difenêtres de cellules et un fond d'en-tête, et défile horizontalement lorsque les colonnes dépassent la largeur disponible. Utilisez-le pour les tables de référence des paramètres, propriétés ou comparaisons au lieu d'écrire des règles `.table` personnalisées.

## Exemple

:::example {id="utilities/tables/table-frame" label="table-frame around a table"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `table-frame` | `at md and up: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background); .table-frame > .table { at md and up: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame > .table > :not(caption) > * > * { at md and up: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { at md and up: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :has(> .sr-only:only-child) { at md and up: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame > .table > :not(caption) > * > :first-child { at md and up: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > :last-child { at md and up: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame > .table > :not(caption) > * > .text-center { at md and up: text-align: center }; .table-frame > .table > :not(caption) > * > .text-end { at md and up: text-align: end }; .table-frame > .table > :not(caption) > * > .table-numeric { at md and up: text-align: end }; .table-frame > .table > :not(caption) > tr > :first-child { at md and up: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame > .table > :is(tbody, tfoot) > tr > :first-child { at md and up: background-color: var(--sf-table-frame-background) }; .table-frame > .table > :not(caption) > * > *:last-child { at md and up: border-inline-end-width: var(--sf-0) }; .table-frame > .table > :last-child > tr:last-child > * { at md and up: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame > .table > thead > tr > * { at md and up: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) { at md and up: --sf-table-frame-border-color: var(--sf-outline-variant); --sf-table-frame-radius: var(--sf-radius--surface); --sf-table-frame-background: var(--sf-surface-place); --sf-table-frame-head-color: var(--sf-on-surface-variant); --sf-table-frame-head-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-block: calc((var(--sf-ui-1--control-height) - var(--sf-text-height-1) - var(--sf-px)) / 2); --sf-table-frame-cell-padding-inline: var(--sf-space-1); --sf-table-frame-cell-min-inline-size: var(--sf-e0); width: 100%; inline-size: 100%; overflow: auto; scroll-padding: var(--sf-focus-room); border-width: var(--sf-px); border-style: solid; border-color: var(--sf-table-frame-border-color); border-radius: var(--sf-table-frame-radius); background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table { at md and up: width: 100%; inline-size: 100%; margin: 0; border: 0; border-color: revert-layer; border: 0; border-radius: 0; border-collapse: separate; border-spacing: 0; word-break: normal; word-wrap: normal }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > * { at md and up: min-width: var(--sf-table-frame-cell-min-inline-size); min-inline-size: var(--sf-table-frame-cell-min-inline-size); padding-top: var(--sf-table-frame-cell-padding-block); padding-bottom: var(--sf-table-frame-cell-padding-block); padding-block: var(--sf-table-frame-cell-padding-block); padding-left: var(--sf-table-frame-cell-padding-inline); padding-right: var(--sf-table-frame-cell-padding-inline); padding-inline: var(--sf-table-frame-cell-padding-inline); border-width: var(--sf-0); border-inline-end-width: var(--sf-px); border-inline-end-style: solid; border-inline-end-color: var(--sf-table-frame-border-color); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); border-bottom-style: solid; border-block-end-style: solid; border-bottom-color: var(--sf-table-frame-border-color); border-block-end-color: var(--sf-table-frame-border-color); text-align: start; vertical-align: top }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child) { at md and up: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :has(> .sr-only:only-child) { at md and up: min-width: var(--sf-0); min-inline-size: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :first-child { at md and up: padding-inline-start: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > :last-child { at md and up: padding-inline-end: calc(var(--sf-table-frame-cell-padding-inline) - var(--sf-px)) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-center { at md and up: text-align: center }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .text-end { at md and up: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > .table-numeric { at md and up: text-align: end }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > tr > :first-child { at md and up: position: sticky; inset-inline-start: 0; z-index: 1 }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :is(tbody, tfoot) > tr > :first-child { at md and up: background-color: var(--sf-table-frame-background) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :not(caption) > * > *:last-child { at md and up: border-inline-end-width: var(--sf-0) }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > :last-child > tr:last-child > * { at md and up: border-bottom-color: transparent; border-block-end-color: transparent }; .table-frame:not(:where(:has(> .table > tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > .table > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> .table > :not(caption) > tr .table-key:where(tr > *)))) > .table > thead > tr > * { at md and up: padding-top: var(--sf-table-frame-head-padding-block); padding-bottom: var(--sf-table-frame-head-padding-block); padding-block: var(--sf-table-frame-head-padding-block); background-color: var(--sf-table-frame-head-background, var(--sf-table-frame-background)); color: var(--sf-table-frame-head-color); font-weight: var(--sf-weight--medium); vertical-align: bottom }` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-surface-place` | `var(--sf-surface-page)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); at lg and up: var(--sf-b6)` |
| `--sf-e0` | `5rem` |
| `--sf-focus-room` | `var(--sf-space-1\/4)` |
| `--sf-0` | `0` |
| `--sf-table-frame-head-background` | Définie par le thème |
| `--sf-weight--medium` | `500` |

## Utilisation

Enrouler un tableau qui a la classe `table` dans un élément avec `table-frame` :

```html
<div class="table-frame">
  <table class="table">
    <thead>…</thead>
    <tbody>…</tbody>
  </table>
</div>
```

La classe expose les variables pour les dimensions et les couleurs des cadres. Définissez une variable sur l'enveloppe pour changer un cadre ou dans le thème du projet pour changer tous les cadres :

| Variable | Par défaut | Contrôles |
|:---|:---|:---|
| `--sf-table-frame-border-color` | `var(--sf-outline-variant)` | Couleur du cadre et du séparateur de cellules |
| `--sf-table-frame-radius` | `var(--sf-radius--surface)` | Rayon de coin du cadre |
| `--sf-table-frame-background` | `var(--sf-surface-place)`, le fond de la surface derrière le framework | Cadre et arrière-plan de la cellule |
| `--sf-table-frame-head-background` | `var(--sf-surface-container)` | En-tête |
| `--sf-table-frame-head-color` | `var(--sf-on-surface)` | Couleur du texte de l'en-tête |
| `--sf-table-frame-head-padding-block` | `var(--sf-space-1)` | Marges intérieures supérieure et inférieure de l’en-tête |
| `--sf-table-frame-cell-padding-block` | `var(--sf-space-1/2)` | Marges intérieures supérieure et inférieure des cellules |
| `--sf-table-frame-cell-padding-inline` | `var(--sf-space-1)` | Marges intérieures gauche et droite des cellules |
| `--sf-table-frame-cell-min-inline-size` | `var(--sf-e0)` | Largeur minimale de la cellule |

## Limites

- L'enveloppe dessine le framework et le tableau utilise des bords séparés. Avec les bords effondrés, la ligne extérieure du tableau se chevaucherait le framework et le carré des coins.
- Les styles s'appliquent uniquement à un tableau qui est un enfant direct de l'enveloppe. Les tables nichées conservent leurs propres styles.
- La dernière colonne et la rangée omettent leur séparateur extérieur. Le framework fournit ce bord.
- Il n'y a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Styles de tableau par défaut](/fr/utilities/tables/tables-default-parameters/)
- [Bordures du tableau](/fr/utilities/tables/table-border/)
