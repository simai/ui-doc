---
title: "Étendue sur plusieurs lignes"
description: "Définissez le nombre de lignes d'un élément de grille."
---

# Étendue sur plusieurs lignes

Les classes `row-span-*` définissent `grid-row`, le nombre de lignes de grilles d'un élément s'étend. Utilisez-les pour étendre une carte, une image ou une barre latérale à la hauteur de plusieurs éléments adjacents.

## Exemple

### Nombre de lignes

La grille a trois colonnes. L'élément surligné montre sa classe. Utilisez `row-span-full` dans une grille avec un modèle de ligne, comme `grid-row-3` dans cet exemple.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3 et row-span-full"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

Pour les noms de classe précédents dans ce module et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:row-auto`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `row-span-1` par `row-span-6` précise combien de lignes l'élément s'étend de la position que la grille lui attribue.
- `row-span-full` s'étend de la première à la dernière ligne du modèle [`grid-row-*`](/fr/utilities/grid/grid-template-rows/).
- `row-auto` réinitialise la portée sur une ligne.

Utilisez [`row-start-*`](/fr/utilities/grid/grid-row-start/) et [`row-end-*`](/fr/utilities/grid/grid-row-end/) pour définir les lignes de démarrage et de fin de l'élément.

### Grande carte de galerie

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">Photo principale</figure>
  <figure>Photographie</figure>
  <figure>Photographie</figure>
  <figure>Photographie</figure>
  <figure>Photographie</figure>
</div>
```

### Alias

Chaque classe a également un alias avec le préfixe `grid-`, comme `grid-row-span-2`, `grid-row-span-full`, ou `grid-row-auto`. Les valeurs sont identiques. Utilisez les noms courts dans le balisage pour correspondre aux classes de colonne `col-span-*`.

## Limites

- `row-span-full` n'épaissit que les lignes du modèle. Dans une grille sans modèle, l'élément occupe une ligne.
- `row-span-2` définit le nombre de lignes occupées par l’élément. La classe `grid-row-2`, de nom voisin, définit le modèle des lignes sur le conteneur.

## Voir aussi

- [Définition des lignes de la grille](/fr/utilities/grid/grid-template-rows/)
- [Début de ligne](/fr/utilities/grid/grid-row-start/)
- [Fin de ligne](/fr/utilities/grid/grid-row-end/)
- [Étendue sur plusieurs colonnes](/fr/utilities/grid/grid-column/)
