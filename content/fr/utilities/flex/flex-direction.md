---
title: "Direction de l’axe principal"
description: "Organiser les éléments flex dans une rangée ou une colonne, en ordre avant ou inversé."
---

# Direction de l’axe principal

Les classes `flex-row` et `flex-col` définissent `flex-direction`, l'axe principal d'un conteneur flexible, à une ligne ou une colonne. Les variantes avec `-reverse` inversent l'ordre de l'élément. Utilisez-les avec [`flex`](/fr/utilities/layout/display/) pour définir la direction ou la modifier à différentes largeurs de fenêtre.

## Exemple

### Ligne et colonne

Les trois éléments ont le même ordre de balisage dans chaque exemple. L'étiquette ci-dessus montre la classe de conteneur.

:::example {id="utilities/flex/flex-direction" label="flex-row, flex-row-reverse, flex-col, flex-col-reverse"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. Les éléments forment une colonne sur des écrans étroits et une ligne de `md` vers le haut.

:::example {id="utilities/flex/flex-direction-responsive" label="flex-col md:flex-row"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `flex-row` | `flex-direction: row` | — |
| `flex-col` | `flex-direction: column` | — |
| `flex-row-reverse` | `flex-direction: row-reverse` | — |
| `flex-col-reverse` | `flex-direction: column-reverse` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:flex-row`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- `flex-row` est la direction par défaut pour un conteneur flexible. Utilisez-le pour restaurer une ligne après `flex-col` à une largeur de viewport différente.
- `flex-col` empile des éléments verticalement, comme dans un formulaire, un menu ou une liste de cartes sur un téléphone.
- `flex-row-reverse` et `flex-col-reverse` inverser la commande visuelle. Le marquage reste le même.

### Colonne sur téléphones, rangée sur écrans plus larges

```html
<div class="flex flex-col md:flex-row gap-2">
  <aside class="md:basis-1/4">Filtres</aside>
  <main class="md:basis-3/4">Liste</main>
</div>
```

La direction détermine également comment fonctionnent les autres classes. Avec `flex-col`, les classes [`justify-*`](/fr/utilities/grid-and-flexbox-utilities/justify-content/) alignent les éléments verticalement et les classes [`items-cross-*`](/fr/utilities/grid-and-flexbox-utilities/align-items/) les alignent horizontalement.

## Limites

- `flex-row` suit la direction d'écriture. Avec `dir="rtl"`, une ligne tourne de droite à gauche et `flex-row-reverse` tourne de gauche à droite.
- Les variantes avec `-reverse` changent la commande visuelle. Lecteurs de clavier et d'écran suivent la commande de balisage. Si la commande affecte le sens, modifiez la commande de balisage.

## Voir aussi

- [Affichage](/fr/utilities/layout/display/)
- [Retour à la ligne des éléments flexibles](/fr/utilities/flex/flex-wrap/)
- [Ordre](/fr/utilities/grid-and-flexbox-utilities/order/)
- [Alignement du contenu sur l’axe principal](/fr/utilities/grid-and-flexbox-utilities/justify-content/)
