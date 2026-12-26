---
title: "Style du contour"
description: "Définir un contour solide, broché, pointillé ou double, ou enlever le contour."
---

# Style du contour

Les classes `outline-{style}` définissent `outline-style`. Utilisez-les pour activer le style de ligne dont vous avez besoin ou pour supprimer le contour.

## Exemple

Chaque échantillon énumère sa classe de style en dessous. Les classes `outline-primary outline-offset-2` définissent la couleur et le décalage.

:::example {id="utilities/outline/outline-style" label="Styles de présentation"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

| Classe | Ligne |
| :--- | :--- |
| `outline-solid` | Solide |
| `outline-dashed` | Déchirée |
| `outline-dotted` | Pointillé |
| `outline-double` | Double ligne, visible depuis `outline-3` |
| `outline-none` | Pas de plan général |

Le style de contour par défaut est `none`. Ajoutez une classe de style ou la classe de noyau `outline` pour dessiner un contour.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">Point d'insertion</div>
```

## Limites

- `outline-hidden` n'a aucun effet dans cette version. Les navigateurs rejettent la déclaration parce que `hidden` est invalide pour `outline-style`. Utilisez `outline-none` pour supprimer le contour.
- `outline-none` sur un élément ciblé supprime l'indicateur de focus visible. Fournissez un autre indicateur clair avant de le supprimer.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Épaisseur du contour](/fr/utilities/outline/outline-width/)
- [Couleur du contour](/fr/utilities/outline/outline-color/)
- [Focus](/fr/guide/size-and-type/focus/)
