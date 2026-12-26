---
title: "Débordement"
description: "Contrôle si le contenu qui déborde un élément reste visible, est coupé ou peut défiler."
---

# Débordement

Les classes `overflow-*` définissent `overflow` pour les deux axes, ou `overflow-x` et `overflow-y` pour les axes individuels. Utilisez-les sur les listes, tables, panneaux et cartes avec une largeur ou une hauteur restreinte lorsque leur contenu peut dépasser l'espace disponible.

## Exemple

### Les deux axes

Tous les exemples utilisent la même hauteur et le même texte. L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/layout/overflow" label="overflow-visible, overflow-hidden, overflow-auto et overflow-scroll"}
:::

### Axe unique

Les classes `-x-` et `-y-` contrôlent un axe unique. Ces exemples montrent une large rangée qui défile horizontalement et une liste qui défile verticalement.

:::example {id="utilities/layout/overflow-axis" label="overflow-x-* et overflow-y-*"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `overflow-auto` | `overflow: auto` | — |
| `overflow-hidden` | `overflow: hidden` | — |
| `overflow-visible` | `overflow: visible` | — |
| `overflow-scroll` | `overflow: scroll` | — |
| `overflow-x-auto` | `overflow-x: auto` | — |
| `overflow-y-auto` | `overflow-y: auto` | — |
| `overflow-x-hidden` | `overflow-x: hidden` | — |
| `overflow-y-hidden` | `overflow-y: hidden` | — |
| `overflow-x-visible` | `overflow-x: visible` | — |
| `overflow-y-visible` | `overflow-y: visible` | — |
| `overflow-x-scroll` | `overflow-x: scroll` | — |
| `overflow-y-scroll` | `overflow-y: scroll` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:overflow-auto`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez une valeur

- `overflow-visible` est la valeur par défaut. Le contenu s'étend au-delà de l'élément et peut chevaucher ses voisins.
- `overflow-hidden` clips excès de contenu sans afficher les barres de défilement. Utilisez-le pour les cartes d'image arrondies ou pour cliper des couches décoratives.
- `overflow-auto` affiche une barre de défilement uniquement lorsque le contenu déborde. Utilisez-le pour la plupart des zones défilables.
- `overflow-scroll` fournit toujours des barres de défilement, même lorsque le contenu correspond. La réserve de l'espace de la barre de défilement maintient la mise en page stable au fur et à mesure que le contenu change. Sur les systèmes avec des barres de défilement superposées, comme macOS par défaut, la barre de défilement n'apparaît que pendant le défilement.

### Faire défiler un tableau large

```html
<div class="overflow-x-auto">
  <table class="w-full">…</table>
</div>
```

### Panneau défilant de hauteur fixe

```html
<ul class="h-f4 overflow-y-auto">…</ul>
```

### Activer le défilement à certains points de rupture

Un préfixe de fenêtre s'applique à la largeur spécifiée et au-dessus:

```html
<div class="overflow-x-auto md:overflow-visible"></div>
```

## Limites

- Si un axe utilise une valeur autre que `visible`, le navigateur calcule `visible` sur l'autre axe comme `auto`. La combinaison de `overflow-x-hidden overflow-y-visible` permet donc le défilement vertical et les clips de contenu débordant.
- Le rognage et le défilement nécessitent une dimension contrainte. Donnez une hauteur ou une largeur à la zone.
- Rendez accessible un clavier de zone défilant lorsqu'il n'a pas de descendants focalisables. Ajoutez `tabindex="0"` et une étiquette accessible.
- Toute valeur autre que `overflow-visible` clips ombres et parties descendants en surbrillance sur les bords de l'élément, y compris absolument positionné conseils et menus.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Comportement du défilement](/fr/utilities/overscroll/overscroll-behavior/)
- [Troncature de texte](/fr/utilities/typography/text-overflow/)
- [Rapport largeur/hauteur](/fr/utilities/layout/aspect-ratio/)
