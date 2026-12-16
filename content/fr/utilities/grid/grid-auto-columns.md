---
title: "Largeur des colonnes implicites"
description: "Définissez la largeur des colonnes que la grille crée en dehors de son modèle."
---

# Largeur des colonnes implicites

Les classes `auto-cols-*` définissent `grid-auto-columns`, la largeur des colonnes que la grille crée en dehors de son modèle. Utilisez-les avec `grid-flow-col` lorsque le nombre d'éléments détermine le nombre de colonnes, comme dans une barre d'outils, une liste d'onglets ou une rangée de cartes.

## Exemple

### Largeur de la colonne

Cette grille utilise `grid-flow-col` sans modèle de colonne, donc chaque élément obtient sa propre colonne. L'étiquette ci-dessus montre la classe de conteneur.

:::example {id="utilities/grid/grid-auto-columns" label="auto-cols, auto-cols-min, auto-cols-max, auto-cols-fr"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `auto-cols` | `grid-auto-columns: auto` | — |
| `auto-cols-min` | `grid-auto-columns: -webkit-min-content; grid-auto-columns: min-content` | — |
| `auto-cols-max` | `grid-auto-columns: -webkit-max-content; grid-auto-columns: max-content` | — |
| `auto-cols-fr` | `grid-auto-columns: minmax(0, 1fr)` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:auto-cols`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- Les tailles `auto-cols` colonnes à leur contenu et distribue l'espace libre parmi eux. C'est la valeur par défaut.
- Les colonnes `auto-cols-min` taillent le mot le plus long. Le texte enveloppe, donnant les colonnes leur plus étroite largeur.
- `auto-cols-max` ajuste la largeur des colonnes au texte sans retour à la ligne et laisse inutilisé l’espace restant.
- `auto-cols-fr` fait toutes les colonnes aussi larges, peu importe combien il y a.

### Boutons de même largeur

```html
<div class="grid grid-flow-col auto-cols-fr gap-1">
  <button type="button">Retour</button>
  <button type="button">Enregistrer le projet</button>
  <button type="button">Suivant</button>
</div>
```

## Limites

- Ces classes ne s'appliquent qu'aux colonnes en dehors du modèle. Avec `grid-col-*`, elles affectent les colonnes que les éléments ajoutent à la droite du modèle.

## Voir aussi

- [Placement automatique dans la grille](/fr/utilities/grid/grid-auto-flow/)
- [Hauteur des lignes implicites](/fr/utilities/grid/grid-auto-rows/)
- [Définition des colonnes de la grille](/fr/utilities/grid/grid-template-columns/)
