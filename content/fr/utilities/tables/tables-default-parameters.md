---
title: "Styles de tableau par défaut"
description: "La classe table définit la largeur, la marge intérieure des cellules, les séparateurs entre lignes et les variables de couleur. La classe table-sm réduit la marge intérieure des cellules."
---

# Styles de tableau par défaut

`table` applique les styles de tableau du framework : pleine largeur, marge intérieure des cellules, séparateur sous chaque ligne et rôles de couleur du thème. Les autres classes de tableau s’appuient sur elle pour les rayures, les mises en évidence et les bordures. `table-sm` divise la marge intérieure des cellules par deux.

## Exemple

### Tableau avec et sans la classe

La table de gauche n'a pas de classe. La table de droite utilise `table`.

:::example {id="utilities/tables/tables-default-parameters" label="Tableaux avec et sans tableau"}
:::

### Réduire les marges intérieures des cellules

`table-sm` réduit la marge intérieure cellulaire de 8px à 4px. [Densité](/fr/guide/size-and-type/density/) s'applique à une région entière de page. `table-sm` affecte uniquement ce espacement intérieur tableau.

:::example {id="utilities/tables/tables-default-parameters-small" label="table et table table-sm"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `table` | `--sf-table-color: var(--sf-on-surface); --sf-table-head-color: var(--sf-on-surface-variant); --sf-table-border-color: var(--sf-outline-variant); --sf-table-accent-bg: var(--sf-transparent); --sf-table-stripe-color: var(--sf-on-surface); --sf-table-stripe-bg: var(--sf-surface-state-hover); --sf-table-active-color: var(--sf-on-surface); --sf-table-active-bg: var(--sf-surface-state-select); --sf-table-hover-color: var(--sf-on-surface); --sf-table-hover-bg: var(--sf-surface-state-select); width: 100%; inline-size: 100%; margin-bottom: var(--sf-b6); -webkit-margin-after: var(--sf-b6); margin-block-end: var(--sf-b6); color: var(--sf-table-color); vertical-align: top; border-color: var(--sf-table-border-color); text-align: start; null { :where(.table) { caption-side: bottom; border-collapse: collapse }; :where(.table) :where(tbody, td, tfoot, th, thead, tr) { border-color: inherit; border-style: solid; border-width: 0 } }; .table > :not(caption) > * > * { height: var(--sf-ui-1--control-height); block-size: var(--sf-ui-1--control-height); padding: calc(calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)) / 2) calc(var(--sf-space-1) / 2); border-bottom-width: var(--sf-px); border-block-end-width: var(--sf-px); background-image: linear-gradient(var(--sf-table-accent-bg), var(--sf-table-accent-bg)) }; .table > :not(caption) > * > :where(:first-child) { padding-inline-start: var(--sf-space-1) }; .table > :not(caption) > * > :where(:last-child) { padding-inline-end: var(--sf-space-1) }; .table > thead { vertical-align: middle }; .table > tbody { vertical-align: middle }; .table > tfoot { vertical-align: middle }; .table > thead > tr > th { text-align: start }; .table > tbody > tr > th[scope=row] { text-align: start }; .table > thead > tr > th { color: var(--sf-table-head-color); font-weight: var(--sf-weight--medium) }; .table > tbody > tr > th[scope=row] { font-weight: var(--sf-font-weight-bold) }; .table > tbody > tr:where(:hover) > * { --sf-table-accent-bg: var(--sf-table-hover-bg); color: var(--sf-table-hover-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > * { --sf-table-accent-bg: var(--sf-table-active-bg); color: var(--sf-table-active-color); --sf-surface-underlay: var(--sf-surface-place-solid); --sf-surface-place-fill: var(--sf-table-accent-bg) }; .table > tbody > tr[aria-selected=true] > :first-child { box-shadow: inset calc(var(--sf-px) * 2) 0 0 var(--sf-primary) }; .table > :not(caption) > * > :where(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)) { width: 0; inline-size: 0; white-space: nowrap }; .table .table-key-line { display: none }; .table > tbody > tr > * > a:where([href]:not(.sf-button)) { color: var(--sf-link); text-decoration-color: currentColor; text-underline-offset: var(--sf-a3) }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):hover { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)).focus-visible { text-decoration-line: underline }; .table > tbody > tr > * > a:where([href]:not(.sf-button)):focus-visible { text-decoration-line: underline }; .table > :not(caption) > * > * > .line-clamp-2 { margin-bottom: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); -webkit-margin-after: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px); margin-block-end: clamp(-1 * var(--sf-px), calc(var(--sf-ui-2--control-height) - 2 * var(--sf-text-height-1) - var(--sf-px)), 0px) }; .table > caption { padding-top: var(--sf-space-1/2); padding-bottom: var(--sf-space-1/2); padding-block: var(--sf-space-1/2); color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-align: start }; .table > caption.sr-only { padding: 0 }; .table .table-numeric { font-feature-settings: "tnum"; font-variant-numeric: tabular-nums; text-align: end; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) { at md and up: word-break: normal; word-wrap: normal }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > :not(.table-key):not(:has(> sf-checkbox:only-child, > sf-button-icon:only-child, > sf-icon-button:only-child, > input[type=checkbox]:only-child)):not(:has(> .sr-only:only-child)) { at md and up: display: none }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key { at md and up: white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) { at md and up: width: 100%; inline-size: 100%; max-width: 0; max-inline-size: 0 }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> a[href]:not(.sf-button), > .table-key-line) > a[href] { at md and up: display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) > :not(caption) > tr > .table-key:has(> .table-key-line) { at md and up: height: var(--sf-ui-2--control-height); block-size: var(--sf-ui-2--control-height) }; .table:where(:has(> tbody > tr > * sf-button-icon[icon=menu]:only-child:where(tr > * > *), > tbody > tr > * sf-icon-button[icon=menu]:only-child:where(tr > * > *)):has(> :not(caption) > tr .table-key:where(tr > *))) .table-key-line { at md and up: display: block; overflow: hidden; color: var(--sf-on-surface-variant); font-size: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2); text-overflow: ellipsis; white-space: nowrap }` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-surface-state-hover` | `light-dark(var(--sf-neutral-50--alfa-4), var(--sf-neutral-90--alfa-4))` |
| `--sf-surface-state-select` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-b6` | `1rem` |
| `--sf-ui-1--control-height` | `calc(var(--sf-text--height-1) + 2 * var(--sf-ui-1--space-y-tightness-default))` |
| `--sf-ui-2--control-height` | `calc(var(--sf-text--height-2) + 2 * var(--sf-ui-2--space-y-tightness-default))` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-px` | `1px` |
| `--sf-space-1` | `var(--sf-b2); at lg and up: var(--sf-b6)` |
| `--sf-weight--medium` | `500` |
| `--sf-font-weight-bold` | `var(--sf-weight--bold)` |
| `--sf-surface-place-solid` | `var(--sf-surface-page)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-link` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-space-1/2` | `0.5rem; at lg and up: 0.75rem` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-ui-1/2--control-height` | `calc(var(--sf-text--height-1\/2) + 2 * var(--sf-ui-1\/2--space-y-tightness-default))` |
| `--sf-b2` | `0.75rem` |

Échapper la barre oblique dans CSS comme dans `var(--sf-space-1\/2)`.

## Utilisation

```html
<table class="table">
  <thead>
    <tr><th>Ville</th><th>Pays</th></tr>
  </thead>
  <tbody>
    <tr><td>Moscou</td><td>Russie</td></tr>
  </tbody>
</table>
```

Les jeux de classe `table` :

- Une largeur de `100%` et une marge de `1rem` en dessous du tableau.
- `0.5rem` de espacement intérieur dans chaque cellule et une ligne `1px` au-dessous de celle-ci.
- Alignement du texte au début de la ligne, alignement du haut dans les cellules et alignement du bas dans l'en-tête.
- Variables de couleur utilisées par les autres classes de tableau.

| Variable | Par défaut | S'applique à |
| :--- | :--- | :--- |
| `--sf-table-color` | `var(--sf-on-surface)` | Texte |
| `--sf-table-border-color` | `var(--sf-outline-variant)` | Lignes |
| `--sf-table-accent-bg` | Transparent | Fond cellulaire, recouvert de rayures et de points saillants |
| `--sf-table-stripe-bg`, `--sf-table-stripe-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | Les bandes `table-stripe` |
| `--sf-table-active-bg`, `--sf-table-active-color` | `var(--sf-surface-state-select)`, `var(--sf-on-surface)` | `table-active` |
| `--sf-table-hover-bg`, `--sf-table-hover-color` | `var(--sf-surface-state-hover)`, `var(--sf-on-surface)` | `table-hover` |

Définissez la variable sur un tableau pour changer ses couleurs ou dans le thème du projet pour changer toutes les tables.

Utilisez `m-bottom-0` pour supprimer la marge sous le tableau.

## Limites

- Le chargement de la classe applique également `border-collapse: collapse` à chaque `table` sur la page et place son `caption` sous le tableau.
- Centre des navigateurs cellules d'en-têtes `th`. La classe `table` définit l'alignement sur le tableau, mais `th` ne l'hérite pas. Appliquez `text-start` sur les cellules `th` pour aligner les en-têtes avec leurs données.
- Il n'y a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Alternance des lignes et des colonnes](/fr/utilities/tables/tables-alternating-rows-and-columns/)
- [Lignes et cellules actives](/fr/utilities/tables/tables-active-rows-and-cells/)
- [Bordures du tableau](/fr/utilities/tables/table-border/)
- [Disposition du tableau](/fr/utilities/tables/table-layout/)
- [Bordures et espacement des cellules](/fr/utilities/tables/table-border-spacing/)
