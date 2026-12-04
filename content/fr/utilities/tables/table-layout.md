---
title: "Disposition du tableau"
description: "Choisissez si le navigateur calcule les largeurs de colonnes à partir de toutes les cellules ou à partir de la première ligne."
---

# Disposition du tableau

`table-auto` et `table-fixed` définissent `table-layout`, qui contrôle la façon dont le navigateur divise la largeur de le tableau entre les colonnes. Utilisez `table-fixed` pour les largeurs de colonne prévisibles indépendamment des données.

## Exemple

Ces tableaux ne diffèrent que dans leur classe de mise en page. Avec `table-auto`, la colonne avec le texte long prend presque toute la largeur. Avec `table-fixed`, les colonnes partagent la largeur de manière égale et le texte s'enveloppe.

:::example {id="utilities/tables/table-layout" label="table-auto et table-fixed"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `table-auto` | `table-layout: auto` | — |
| `table-fixed` | `table-layout: fixed` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Largeur de la colonne |
| :--- | :--- |
| `table-auto` | Basé sur tous les contenus de la cellule. C'est la valeur par défaut. |
| `table-fixed` | Basé sur des largeurs de première rangée ou `col`. L'espace restant est partagé de manière égale. |

Avec `table-fixed`, définir une largeur de colonne sur sa première rangée de cellule :

```html
<table class="table table-fixed">
  <thead>
    <tr><th class="w-e0">Code</th><th>Désignation des marchandises</th><th class="w-f0">État</th></tr>
  </thead>
  …
</table>
```

`table-fixed` accélère le rendu pour les grandes tables parce que le navigateur peut déterminer les largeurs de colonne avant de lire chaque ligne.

## Limites

- `table-fixed` nécessite une largeur de tableau explicite. La classe `table` définit `width: 100%`.
- Un mot intact peut déborder une cellule `table-fixed` étroite. Activer l'emballage de mots sur cette cellule.
- Il n'y a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Styles de tableau par défaut](/fr/utilities/tables/tables-default-parameters/)
- [Bordures et espacement des cellules](/fr/utilities/tables/table-border-spacing/)
