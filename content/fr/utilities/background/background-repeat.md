---
title: "Répétition de l’arrière-plan"
description: "Choisissez si une image de fond se répète horizontalement, verticalement, dans les deux directions, ou pas du tout."
---

# Répétition de l’arrière-plan

`bg-repeat*` définit `background-repeat`. Utilisez ces classes pour répéter une tuile ou afficher une image unique sans répétition.

## Exemple

Les échantillons utilisent la même tuile. Sa largeur ne se divise pas uniformément dans la largeur de l'échantillon. `bg-repeat` clips les tuiles de bord, `bg-repeat-space` espaces tuiles entières à part et `bg-repeat-round` les écailles.

:::example {id="utilities/background/background-repeat" label="Reprise des classes"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:bg-repeat`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

### Choisir un utilitaire

| Classe | Comportement de tiling |
| :--- | :--- |
| `bg-repeat` | Répéter sur les deux axes, coupure de tuiles (par défaut navigateur) |
| `bg-repeat-x` | Une ligne horizontale |
| `bg-repeat-y` | Une colonne verticale |
| `bg-repeat-none` | Une image sans répétition |
| `bg-repeat-space` | Tuiles entières avec des écarts égaux |
| `bg-repeat-round` | Tuiles entières échappées pour remplir l'élément |

### Image unique

Pour une illustration ou une icône, combinez `bg-repeat-none` avec les classes de position et de taille :

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

Un préfixe de point de rupture s'applique à partir de cette largeur vers le haut, par exemple `md:bg-repeat-none`.

## Limites

- Si une image est plus grande que l'élément, `bg-repeat` et `bg-repeat-space` produisent tous deux une seule tuile clippée.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Taille de l’arrière-plan](/fr/utilities/background/background-size/)
- [Position de l’arrière-plan](/fr/utilities/background/background-position/)
- [Motif d’arrière-plan](/fr/utilities/background/background-pattern/)
