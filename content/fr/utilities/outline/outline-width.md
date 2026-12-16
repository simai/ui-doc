---
title: "Épaisseur du contour"
description: "Définir une largeur de contour de 0 à 4 pixels."
---

# Épaisseur du contour

Les classes `outline-{n}` sont `outline-width`. Joignez-en une avec `outline` ou une classe de style de contour. Les largeurs standard sont `outline-0`, `outline-1` et `outline-2`. Utilisez `3` et `4` pour les contours plus larges. Le Framework dessine automatiquement le focus du clavier (voir [Focus](/fr/guide/size-and-type/focus/) ). Utilisez les classes `focus-visible:` uniquement pour les éléments avec un contour personnalisé.

## Exemple

### Échelle

Chaque échantillon liste sa classe de largeur en dessous. Les classes `outline-primary outline-offset-2` définissent la couleur et le décalage.

:::example {id="utilities/outline/outline-width" label="outline-0 … outline-4"}
:::

### Focus

Le contour devient plus épais sur la focus. Cliquez sur le premier bouton, puis appuyez sur Tab pour mettre au point le second. Le préfixe `focus:` répond aux deux méthodes, tandis que `focus-visible:` répond au focus clavier ici.

:::example {id="utilities/outline/outline-width-states" label="focus: et focus-visible:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `outline-1` | `outline-width: var(--sf-line--border); :where(.outline-1) { outline-style: solid }` | — |
| `outline-2` | `outline-width: var(--sf-line--indicator); :where(.outline-2) { outline-style: solid }` | — |
| `outline-3` | `outline-width: var(--sf-a3); :where(.outline-3) { outline-style: solid }` | — |
| `outline-4` | `outline-width: var(--sf-a4); :where(.outline-4) { outline-style: solid }` | — |
| `outline-0` | `outline-width: var(--sf-0); :where(.outline-0) { outline-style: solid }` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `focus-visible:`, `focus:`. Exemple : `focus-visible:outline-1`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |

## Utilisation

| Classe | Largeur à `1rem = 16px` |
| :--- | :--- |
| `outline-0` | 0 |
| `outline-1` | 1px |
| `outline-2` | 2px |
| `outline-3` | 3px |
| `outline-4` | 4px |

Une classe largeur nécessite un style de contour, puisque la valeur par défaut est `none`. Ajoutez la classe `outline` ou une classe [style de contour](/fr/utilities/outline/outline-style/).

### Core Classes outline et outline-none

| Classe | CSS |
| :--- | :--- |
| `outline` | `outline: var(--sf-px) var(--sf-outline-variant) solid` |
| `outline-none` | `outline-width: var(--sf-0)` |

`outline` définit la largeur, la couleur et le style ensemble, créant un contour solide d'un pixel dans la couleur du bord de surface. La largeur et les classes de couleur peuvent alors surpasser leurs propriétés respectives. `outline-none` élimine la largeur du contour. Ces classes n'ont pas de préfixes de fenêtre ou d'état.

Le noyau dessine la focus du clavier avec une règle `:focus-visible` qui lit les variables de focus. Voir [Focus](/fr/guide/size-and-type/focus/). Sur un élément focalisable, `outline-none` supprime également cette bague. La classe `outline` la remplace par son propre contour mince. Pour garder la focus visible, ajouter des classes d'état comme `focus-visible:outline-2 focus-visible:outline-primary`.

```html
<button class="outline outline-1 outline-primary outline-offset-2 focus-visible:outline-4">Envoyer</button>
```

## Limites

- `outline-0` définit la largeur du contour à zéro, en supprimant l'indicateur de focus visible sur un élément ciblé.
- Cette famille prend en charge `focus:` et `focus-visible:`. Il n'a pas de préfixes de viewport.

## Voir aussi

- [Style du contour](/fr/utilities/outline/outline-style/)
- [Couleur du contour](/fr/utilities/outline/outline-color/)
- [Décalage du contour](/fr/utilities/outline/outline-offset/)
- [Focus](/fr/guide/size-and-type/focus/)
