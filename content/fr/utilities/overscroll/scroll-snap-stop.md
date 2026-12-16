---
title: "Arrêt aux points d’accrochage"
description: "Empêchez le défilement rapide de sauter un élément afin que la bande s'arrête à chaque élément dans la séquence."
---

# Arrêt aux points d’accrochage

`snap-always` et `snap-normal` définissent `scroll-snap-stop`, qui détermine si le défilement rapide peut sauter une cible à la pression. Utilisez `snap-always` pour les bandes et glissières étape par étape où les utilisateurs doivent voir chaque étape.

## Exemple

Faites glisser rapidement les bandes avec un trackpad ou un doigt. Chaque carte couvre la bande. Avec `snap-normal`, la bande peut sauter plusieurs cartes. Avec `snap-always`, il s'arrête à la prochaine.

:::example {id="utilities/overscroll/scroll-snap-stop" label="Saut et arrêts requis"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `snap-normal` | `scroll-snap-stop: normal` | — |
| `snap-always` | `scroll-snap-stop: always` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choix d'une valeur

| Classe | Déroulement rapide |
| :--- | :--- |
| `snap-normal` | Peut sauter un élément, le comportement par défaut |
| `snap-always` | S'arrête à chaque élément |

Appliquer la classe à chaque élément avec sa classe d'alignement :

```html
<div class="flex overflow-auto snap-x snap-mandatory">
  <section class="snap-start snap-always shrink-none w-full">Étape 1</section>
  <section class="snap-start snap-always shrink-none w-full">Étape 2</section>
</div>
```

## Limites

- Ces classes ne s'appliquent qu'aux articles avec alignement d’accrochage à l'intérieur d'un conteneur avec un type d’accrochage.
- Une roue de souris fait défiler habituellement en petites étapes sans sauter des objets. Essayez un trackpad ou un écran tactile pour voir la différence.
- `snap-always` fait passer un élément à la fois par une longue bande. Gardez `snap-normal` pour un catalogue ou une galerie.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Type d’accrochage du défilement](/fr/utilities/overscroll/scroll-snap-type/)
- [Alignement des points d’accrochage](/fr/utilities/overscroll/scroll-snap-align/)
