---
title: "Type d’accrochage du défilement"
description: "Activez le défilement en s'arrêtant sur un conteneur et choisissez son axe et comment le défilement s'arrête strictement sur les éléments."
---

# Type d’accrochage du défilement

`snap-x`, `snap-y`, `snap-both`, `snap-mandatory`, `snap-proximity` et `snap-none` ensemble `scroll-snap-type`, qui contrôle comment un conteneur de défilement s'accroche à ses éléments. Utilisez-les pour les carousels, galeries et les bandes étape par étape qui devraient s'arrêter avec un élément entier en vue.

## Exemple

### Degré de contrainte

Faites glisser les bandes de côté et relâchez entre les cartes. Avec `snap-mandatory`, la bande se règle toujours sur une carte. Avec `snap-proximity`, il s'écrase seulement quand une carte est proche. Avec `snap-none`, il peut s'arrêter n'importe où. Les cartes utilisent `snap-start`.

:::example {id="utilities/overscroll/scroll-snap-type" label="Obligatoire, proximité et coupure de sécurité désactivée"}
:::

### Axe vertical

`snap-y` permet un snapping vertical. Faites défiler la liste et relâchez-la près du début d'un élément.

:::example {id="utilities/overscroll/scroll-snap-type-axis" label="Déroulement vertical"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `snap-x` | `scroll-snap-type: x var(--sf-snap-strictness, proximity)` | — |
| `snap-y` | `scroll-snap-type: y var(--sf-snap-strictness, proximity)` | — |
| `snap-both` | `scroll-snap-type: both var(--sf-snap-strictness, proximity)` | — |
| `snap-mandatory` | `--sf-snap-strictness: mandatory` | — |
| `snap-proximity` | `--sf-snap-strictness: proximity` | — |
| `snap-none` | `scroll-snap-type: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Conteneur et éléments

Définissez le type de clic sur le conteneur de défilement. Appliquez les classes [Alignement des points d’accrochage](/fr/utilities/overscroll/scroll-snap-align/) à ses éléments pour définir leurs positions de clic. Les éléments sans alignement de clic ne sont pas enclenchés.

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <div class="snap-start shrink-none w-f4">…</div>
  <div class="snap-start shrink-none w-f4">…</div>
</div>
```

### Choisir l’axe et le degré de contrainte

| Classe | Quand l'utiliser |
| :--- | :--- |
| `snap-x` | Bande horizontale avec le comportement de proximité par défaut du navigateur |
| `snap-y` | Liste verticale ou diapositives à plein écran |
| `snap-both` | Zone qui défile sur les deux axes |
| `snap-mandatory` | Bande horizontale qui s'arrête toujours sur un objet |
| `snap-proximity` | Bande horizontale qui ne se déclenche que lorsque près d'un objet |
| `snap-none` | Désactiver le claquage |

## Limites

- `snap-mandatory` et `snap-proximity` définissent toujours l'axe `x`. En combinant `snap-y` ou `snap-both`, l'axe change en horizontal. Pour un snapping vertical obligatoire, définissez `scroll-snap-type: y mandatory` dans vos styles de projet.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Alignement des points d’accrochage](/fr/utilities/overscroll/scroll-snap-align/)
- [Arrêt aux points d’accrochage](/fr/utilities/overscroll/scroll-snap-stop/)
- [Marge intérieure de défilement](/fr/utilities/overscroll/scroll-padding/)
