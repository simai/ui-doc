---
title: "Étendue sur plusieurs colonnes"
description: "Définir le nombre de colonnes d'un élément de grille s'étend."
---

# Étendue sur plusieurs colonnes

Les classes `col-span-*` définissent `grid-column`, le nombre de colonnes de grilles d'un élément s'étend. Utilisez-les pour étendre une carte, un champ de formulaire ou une région de page sur plusieurs colonnes.

## Exemple

### Nombre de colonnes

La grille a six colonnes. Chaque élément montre sa classe.

:::example {id="utilities/grid/grid-column" label="col-span-2 à col-span-full et col-auto"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionne le viewport. Chaque élément couvre la rangée entière sur des écrans étroits et deux des six colonnes de `md` vers le haut.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:col-auto`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `col-span-1` par `col-span-12` précise le nombre de colonnes que l'élément s'étend de la position que la grille lui attribue.
- `col-span-full` s'étend de la première à la dernière colonne de modèle.
- `col-auto` réinitialise la portée sur une colonne.

Utilisez [`col-start-*`](/fr/utilities/grid/grid-column-start/) et [`col-end-*`](/fr/utilities/grid/grid-column-end/) pour définir les lignes de démarrage et de fin de l'élément.

### Champ de formulaire pleine largeur

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>Prénom <input type="text"></label>
  <label>Nom de famille <input type="text"></label>
  <label class="md:col-span-full">Commentaire <textarea></textarea></label>
</form>
```

## Limites

- Une valeur `col-span-*` plus grande que le nombre de colonnes de modèle ajoute des colonnes à droite et rend la grille plus large que prévu.
- `col-span-full` n'épaissit que les colonnes du modèle [`grid-col-*`](/fr/utilities/grid/grid-template-columns/). Dans une grille sans modèle, l'élément occupe une colonne.

## Voir aussi

- [Définition des colonnes de la grille](/fr/utilities/grid/grid-template-columns/)
- [Début de colonne](/fr/utilities/grid/grid-column-start/)
- [Fin de colonne](/fr/utilities/grid/grid-column-end/)
- [Étendue sur plusieurs lignes](/fr/utilities/grid/grid-row/)
