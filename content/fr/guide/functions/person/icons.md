---
title: "Sélection d’une icône"
description: "Proposez des icônes pour les rubriques de fiches, les entrées de menu et les tuiles du tableau de bord avec SF.icons.choices."
---

# Sélection d’une icône

Pour choisir une icône de rubrique, de menu ou de tuile, il est plus facile de parcourir une sélection ciblée que toute une police d’icônes. `SF.icons.choices` fournit une liste commune à l’ensemble des composants, regroupant les icônes selon ce qu’elles représentent : identité de l’élément, propriétaire, date, coût ou contenu. Présentez ces choix dans une grille déroulante.

## Utilisation

```js
SF.icons.choices;          // ['folder', 'folder_open', 'topic', 'home', 'dashboard', ...]
SF.icons.choices.length;   // nombre d'icônes dans la liste
```

| Membre | Objet |
|:---|:---|
| `choices` | Un tableau immuable de noms d'icônes des symboles matériels. |

## Disponibilité

Disponible depuis Core dès que `core.js` fonctionne.

## Exemple

La grille déroulante utilise `SF.icons.choices`, avec l'aspect `icon` pour chaque élément. Le journal affiche l'icône sélectionnée.

:::example {id="guide/functions/icons" label="Sélection d’une icône" preview=sandbox log_console=true}
:::

## Cas particuliers

- Le tableau est congelé. Pour le personnaliser, faites une copie, comme dans `[...SF.icons.choices, 'rocket']`.
- La liste fournit uniquement des noms. La page fournit des étiquettes accessibles aux lecteurs d'écran.

## Voir aussi

- [Déroulement](/fr/smart/navigation/dropdown/) montre la mise en page de la grille et les éléments d'icônes.
- [Icônes](/fr/components/content/icons/) décrit la police d'icônes et comment Loader la charge.
