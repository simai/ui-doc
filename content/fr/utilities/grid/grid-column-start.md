---
title: "Début de colonne"
description: "Placez un élément de grille dans une colonne numérotée."
---

# Début de colonne

Les classes `col-start-*` définissent `grid-column-start`, la ligne de grille où un élément démarre. Utilisez-les pour déplacer un élément vers la droite et laisser des colonnes vides sur la gauche, ou pour le placer dans une colonne spécifique indépendamment de l'ordre de balisage.

## Exemple

### Numéro de ligne

La grille a six colonnes, numérotées dans la rangée supérieure. La ligne `1` marque le bord gauche de la première colonne, donc `col-start-3` place l'élément dans la troisième colonne.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:col-start-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `col-start-1` par `col-start-13` spécifie la ligne où l'élément commence. Une grille de douze colonnes a treize lignes.
- `col-start-auto` permet à la grille de choisir une position. Utilisez-la pour remplacer `col-start-*` par une largeur de viewport différente.

Utilisez `col-span-*` pour spécifier une ligne de démarrage et une échelle, ou [`col-end-*`](/fr/utilities/grid/grid-column-end/) pour spécifier les lignes de démarrage et de fin.

### Centrer un bloc dans une grille

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">Texte de l'article</article>
</div>
```

## Limites

- Un numéro de ligne au-delà du modèle ajoute des colonnes à sa droite.
- Les numéros de lignes suivent la direction d'écriture. Avec `dir="rtl"`, la ligne `1` est le bord droit de la grille.

## Voir aussi

- [Fin de colonne](/fr/utilities/grid/grid-column-end/)
- [Étendue sur plusieurs colonnes](/fr/utilities/grid/grid-column/)
- [Début de ligne](/fr/utilities/grid/grid-row-start/)
