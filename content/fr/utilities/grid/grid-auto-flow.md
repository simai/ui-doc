---
title: "Placement automatique dans la grille"
description: "Placez automatiquement les éléments de la grille dans des lignes ou des colonnes, avec un remplissage de trous en option."
---

# Placement automatique dans la grille

Les classes `grid-flow-*` définissent `grid-auto-flow`. Cette propriété détermine dans quelle direction la grille place les éléments sans position explicite et si les emplacements vides peuvent être comblés. Utilisez ces classes pour disposer les éléments en colonnes ou pour regrouper étroitement des cartes de largeurs différentes.

## Exemple

### Lignes et colonnes

Avec `grid-flow-row`, les éléments remplissent une ligne avant de passer à la suivante. Avec `grid-flow-col`, les éléments remplissent une colonne de haut en bas, comme indiqué ici dans une grille à deux rangées.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row et grid-flow-col"}
:::

### Combler les espaces vides

Les articles 2 et 3 couvrent plusieurs colonnes. Sans position dense, ils laissent des cellules vides. Avec `grid-flow-row-dense`, les articles ultérieurs remplissent les trous, changeant l'ordre visuel.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row et grid-flow-row-dense"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:grid-flow-row`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `grid-flow-row` place les éléments dans des lignes. C'est la grille conteneur par défaut. Utilisez la classe pour la restaurer à une largeur de viewport différente.
- `grid-flow-col` place les éléments dans des colonnes. Définissez le nombre de lignes avec [`grid-row-*`](/fr/utilities/grid/grid-template-rows/) ou tous les éléments apparaîtront en une seule ligne.
- `grid-flow-row-dense` et `grid-flow-col-dense` procèdent de la même manière, mais les éléments suivants comblent les espaces laissés par les éléments plus larges.

### Galerie dense

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">Large photo</figure>
  <figure class="col-span-3">Panorama</figure>
  <figure>Photographie</figure>
  <figure>Photographie</figure>
</div>
```

## Limites

- Avec le placement dense, l'ordre visuel peut différer de l'ordre de balisage que suivent le lecteur de clavier focus et d'écran. Évitez le placement dense où les questions de commande, telles que les listes de liens, les formulaires et les étapes.

## Voir aussi

- [Définition des colonnes de la grille](/fr/utilities/grid/grid-template-columns/)
- [Définition des lignes de la grille](/fr/utilities/grid/grid-template-rows/)
- [Largeur des colonnes implicites](/fr/utilities/grid/grid-auto-columns/)
