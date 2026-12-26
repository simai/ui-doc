---
title: "Alignement des points d’accrochage"
description: "Alignez un élément de décrochage avec le début, le centre ou l'extrémité du conteneur lorsque le défilement s'arrête."
---

# Alignement des points d’accrochage

`snap-start`, `snap-center`, `snap-end` et `snap-align-none` ensemble `scroll-snap-align`, qui précise où l'article s'aligne dans le conteneur. Appliquez-les sur les articles à l'intérieur d'un conteneur avec un [Type d’accrochage du défilement](/fr/utilities/overscroll/scroll-snap-type/).

## Exemple

Faites glisser les bandes de côté et relâchez. Les légendes nomment la classe sur les cartes. Chaque carte s'arrête au début, au centre ou à la fin de sa bande.

:::example {id="utilities/overscroll/scroll-snap-align" label="Démarrer, centrer et terminer"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `snap-start` | `scroll-snap-align: start` | — |
| `snap-end` | `scroll-snap-align: end` | — |
| `snap-center` | `scroll-snap-align: center` | — |
| `snap-align-none` | `scroll-snap-align: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choix d'un alignement

| Classe | Où la carte s'arrête |
| :--- | :--- |
| `snap-start` | Au début du conteneur, pour les bandes lue de gauche à droite |
| `snap-center` | Au centre, pour les carrousels qui se concentrent sur une carte à la fois |
| `snap-end` | À la fin du conteneur |
| `snap-align-none` | Ne pas craquer. Utiliser pour des objets individuels dans une bande. |

```html
<div class="flex gap-2 overflow-auto snap-x snap-mandatory">
  <figure class="snap-center shrink-none w-f6">…</figure>
  <figure class="snap-center shrink-none w-f6">…</figure>
</div>
```

Utilisez [Marge intérieure de défilement](/fr/utilities/overscroll/scroll-padding/) et [Marge de défilement](/fr/utilities/overscroll/scroll-margin/) pour régler l'écart entre le bord du conteneur et la carte.

## Limites

- Ces classes nécessitent un type de snap de défilement sur le conteneur.
- `start` et `end` sont des bords logiques. Une bande horizontale commence sur la droite dans l'écriture de droite à gauche.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Type d’accrochage du défilement](/fr/utilities/overscroll/scroll-snap-type/)
- [Arrêt aux points d’accrochage](/fr/utilities/overscroll/scroll-snap-stop/)
