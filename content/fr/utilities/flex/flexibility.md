---
title: "Propriété raccourcie flex"
description: "Contrôler la croissance, la réduction et la taille initiale avec une classe."
---

# Propriété raccourcie flex

Les classes `flex-*` règlent la propriété raccourcie `flex`, qui définit à la fois le facteur d’agrandissement, le facteur de réduction et la taille de base d’un élément flexible. Pour les combinaisons courantes, utilisez-les à la place des classes distinctes `grow`, `shrink` et `basis-*`.

## Exemple

### Croissance

Chacun des trois éléments a une longueur de texte différente et utilise la même classe. Avec `flex-1`, les éléments ont des largeurs égales. Avec `flex-auto`, l'élément avec le texte plus long reste plus large. Avec `flex-initial`, les éléments gardent leurs tailles et laissent de l'espace libre.

:::example {id="utilities/flex/flexibility" label="flex-1, flex-auto et flex-initial"}
:::

### Rétrécissement

Les éléments sont plus larges que le conteneur. Un élément avec `flex-none` ou `flex-content` conserve la largeur de son texte. Un élément avec `flex-initial` rétrécit et son enveloppe de texte.

:::example {id="utilities/flex/flexibility-none" label="flex-none, flex-content et flex-initial dans un conteneur étroit"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `flex-1` | `flex: 1 1 0%` | — |
| `flex-auto` | `flex: 1 1 auto` | — |
| `flex-content` | `flex: 1 0 auto` | — |
| `flex-initial` | `flex: 0 1 auto` | — |
| `flex-none` | `flex: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:flex-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

| Classe | Croissance | Rétrécissements | Taille de départ |
| :--- | :--- | :--- | :--- |
| `flex-1` | Oui | Oui | Zéro, donc les éléments partagent l'espace de manière égale |
| `flex-auto` | Oui | Oui | Taille propre |
| `flex-content` | Oui | Non | Taille propre |
| `flex-initial` | Non | Oui | Taille propre |
| `flex-none` | Non | Non | Taille propre |

`flex-initial` restaure la valeur par défaut d'un élément flex. Utilisez-le pour réinitialiser l'élément à une largeur de viewport différente.

### Colonnes à largeur égale

```html
<div class="flex gap-2">
  <div class="flex-1">Colonne</div>
  <div class="flex-1">Colonne avec un texte long</div>
  <div class="flex-1">Colonne</div>
</div>
```

### Barre latérale et contenu principal

```html
<div class="flex gap-2">
  <aside class="flex-none w-g0">Panneau à largeur fixe</aside>
  <main class="flex-1 min-w-0">Zone principale</main>
</div>
```

## Limites

- Ces classes ne s'appliquent qu'aux enfants directs d'un contenant flexible.
- `flex-1` ne peut pas rétrécir un élément en dessous de la largeur de son mot ou de son image le plus long. Ajoutez `min-w-0` pour permettre cela.
- Sur cette page, `flex` est une valeur de propriété sur un élément. La classe `flex` qui crée un conteneur flexible est documentée sous [Affichage](/fr/utilities/layout/display/).

## Voir aussi

- [Facteur d’agrandissement](/fr/utilities/flex/flex-grow/)
- [Facteur de réduction](/fr/utilities/flex/flex-shrink/)
- [Taille de base des éléments flexibles](/fr/utilities/flex/flex-basis/)
- [Affichage](/fr/utilities/layout/display/)
