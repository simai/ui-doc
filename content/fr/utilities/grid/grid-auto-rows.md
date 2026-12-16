---
title: "Hauteur des lignes implicites"
description: "Définissez la hauteur des lignes que la grille crée en dehors de son modèle."
---

# Hauteur des lignes implicites

Les classes `auto-rows-*` définissent `grid-auto-rows`, la hauteur des lignes que la grille crée en dehors de son modèle comme des éléments sont ajoutés. Utilisez-les pour donner des lignes égales hauteurs ou les empêcher d'étirer pour remplir le conteneur.

## Exemple

### Hauteur de la ligne

Cette grille à trois colonnes a une hauteur fixe. Le deuxième élément a deux lignes de texte. L'étiquette ci-dessus montre la classe de conteneur.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:auto-rows`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `auto-rows` tailles lignes à leur contenu et distribue la hauteur libre conteneur. C'est la valeur par défaut.
- `auto-rows-min` et `auto-rows-max` rangées de taille à leur contenu sans les étirer. L'espace libre reste en dessous.
- `auto-rows-fr` donne à toutes les rangées la hauteur de la rangée la plus haute.

### Cartes d'égale hauteur

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>Carte courte</article>
  <article>Carte avec une longue description qui couvre plusieurs lignes</article>
  <article>Carte</article>
</div>
```

## Limites

- Ces classes ne s'appliquent qu'aux lignes en dehors du modèle [`grid-row-*`](/fr/utilities/grid/grid-template-rows/).

## Voir aussi

- [Largeur des colonnes implicites](/fr/utilities/grid/grid-auto-columns/)
- [Définition des lignes de la grille](/fr/utilities/grid/grid-template-rows/)
- [Placement automatique dans la grille](/fr/utilities/grid/grid-auto-flow/)
