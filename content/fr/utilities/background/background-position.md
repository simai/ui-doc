---
title: "Position de l’arrière-plan"
description: "Posez une image de fond à un coin, un côté ou le centre de son élément."
---

# Position de l’arrière-plan

Classes de position définies `background-position`. Utilisez-les pour aligner une image qui ne se répète pas ou est plus petite que l'élément, ou pour choisir la partie d'une image qui reste visible avec `bg-cover`.

## Exemple

### Coin, côté et centre

La même image non répétitive en neuf positions. Chaque échantillon est étiqueté avec sa classe.

:::example {id="utilities/background/background-position" label="Neuf postes"}
:::

### Autres noms

`bg-top` et `bg-bottom` centrent l'image sur le bord supérieur ou inférieur. Les classes contenant `inline-start` ou `inline-end` produisent les mêmes positions que `left` et `right`.

:::example {id="utilities/background/background-position-names" label="bg-top, bg-bottom et les classes inline-start et inline-end"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture s'applique à partir de cette largeur vers le haut. Redimensionner le fenêtre : l'image commence en haut à gauche, se déplace vers le centre à `md`, et vers le bas à droite à `xl`.

:::example {id="utilities/background/background-position-responsive" label="Position selon la largeur de la fenêtre"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:bg-bottom`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

### Choisir un utilitaire

| Classes | Position de l'image |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | Bord supérieur: gauche, centre, droite |
| `bg-left`, `bg-center`, `bg-right` | Centre vertical : gauche, centre, droite |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | Bord inférieur : gauche, centre, droite |
| `bg-top`, `bg-bottom` | Centrée sur le bord supérieur ou inférieur |
| `bg-inline-start…`, `bg-inline-end…` | Équivalent à `bg-left…` et `bg-right…` |

### Garder le sujet visible

Avec `bg-cover`, les bords de l'image peuvent être recoupés. Posez l'image pour garder son sujet visible, par exemple le haut d'un portrait ou le bas d'un paysage.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### Icône dans un champ

Pour placer une petite image non répétitive au bord d'une entrée :

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## Limites

- `bg-inline-start…` et `bg-inline-end…` utilisent des `left` physiques et `right` et ne reflètent pas les mises en page de droite à gauche.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Taille de l’arrière-plan](/fr/utilities/background/background-size/)
- [Répétition de l’arrière-plan](/fr/utilities/background/background-repeat/)
- [Origine de l’arrière-plan](/fr/utilities/background/background-origin/)
