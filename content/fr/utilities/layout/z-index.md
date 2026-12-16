---
title: "Position sur l’axe Z"
description: "Les ensembles qui se chevauchent apparaissent sur le dessus."
---

# Position sur l’axe Z

Les classes `z-*` définissent l'ordre de mise en place. Parmi les éléments positionnés qui se chevauchent, celui avec le niveau supérieur apparaît en haut. Utilisez-les pour les superpositions locales, comme une icône sur une carte ou une barre fixe au-dessus du contenu.

## Exemple

Les trois couches partagent un bloc positionné. `z-2` est en haut, `z-1` est en dessous et `z-0` est en bas, même si il vient dernier dans le markup.

:::example {id="utilities/layout/z-index" label="Ordre d'emboutissage"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `z-auto` | `z-index: auto` | — |
| `z--1` | `z-index: var(--sf-z-index--1)` | — |
| `z-1` | `z-index: var(--sf-z-index-1)` | — |
| `z-2` | `z-index: var(--sf-z-index-2)` | — |
| `z-3` | `z-index: var(--sf-z-index-3)` | — |
| `z-4` | `z-index: var(--sf-z-index-4)` | — |
| `z-5` | `z-index: var(--sf-z-index-5)` | — |
| `z-6` | `z-index: var(--sf-z-index-6)` | — |
| `z-7` | `z-index: var(--sf-z-index-7)` | — |
| `z-8` | `z-index: var(--sf-z-index-8)` | — |
| `z-9` | `z-index: var(--sf-z-index-9)` | — |
| `z-0` | `z-index: var(--sf-z-index-0)` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:z-auto`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-z-index--1` | `-1` |
| `--sf-z-index-1` | `10` |
| `--sf-z-index-2` | `20` |
| `--sf-z-index-3` | `30` |
| `--sf-z-index-4` | `40` |
| `--sf-z-index-5` | `50` |
| `--sf-z-index-6` | `60` |
| `--sf-z-index-7` | `70` |
| `--sf-z-index-8` | `80` |
| `--sf-z-index-9` | `90` |
| `--sf-z-index-0` | `0` |

## Utilisation

### Lever un élément au-dessus de ses voisins

Appliquer la classe sur un élément positionné (`relative`, `absolute`, `fixed`, ou `sticky` ) ou sur un élément de Flexbox ou de grille.

```html
<div class="relative">
  <img src="product.jpg" alt="Fauteuil confortable">
  <span class="absolute top-0 inline-end-0 z-1">Remise de 20 %</span>
</div>
```

### Placer un calque derrière le contenu

`z--1` place un élément derrière des frères et sœurs dans le même contexte d'empilage. Utilisez-le pour une couche décorative derrière le texte, par exemple.

### Conserver les couches dans un bloc

Les niveaux sont comparés uniquement dans un contexte de empilement. Appliquez [`isolate`](/fr/utilities/layout/isolation/) sur un bloc pour garder ses calques indépendants des autres calques de page.

## Limites

- `z-index` n'a aucun effet sur un élément positionné statiquement en dehors d'une disposition flexible ou de grille.
- Un niveau ne peut pas élever un élément au-dessus de son contexte de empilement. Un descendant d'un bloc `z-1` reste en dessous de ce bloc `z-2` frère.
