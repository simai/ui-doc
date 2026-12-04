---
title: "Décoration des boîtes fragmentées sur plusieurs lignes"
description: "Déterminez si les lignes d’un élément en ligne partagent un même fond, une même bordure, une même marge intérieure et les mêmes arrondis, ou si la décoration se répète sur chaque ligne."
---

# Décoration des boîtes fragmentées sur plusieurs lignes

`box-slice` et `box-clone` définissent `box-decoration-break`. Lorsqu'un élément en ligne s'enveloppe sur plusieurs lignes, le navigateur le divise en fragments. La classe détermine si on coupe la décoration à chaque ligne casse ou répéte sur chaque fragment. Utilisez-la pour le texte en surbrillance, les étiquettes ou les liens avec un fond et une bordure qui peuvent envelopper.

## Exemple

Le même élément en ligne enrobe trois lignes avec un fond, une bordure, une marge intérieure et des coins arrondis. L'étiquette au-dessus de chaque échantillon identifie sa classe.

:::example {id="utilities/layout/box-decoration-break" label="box-slice et box-clone"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `box-slice` | `box-decoration-break: slice` | — |
| `box-clone` | `box-decoration-break: clone` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

`box-slice` est le navigateur par défaut. Le navigateur dessine la décoration comme si l'élément était intact, puis le coupe à des ruptures de ligne. Seul le début de la première ligne et la fin de la dernière ont une bordure et des coins arrondis. Les ruptures de ligne ne ajoutent pas de espacement intérieur horizontal.

`box-clone` décore chaque fragment séparément. Chaque ligne a sa propre bordure complète, son rayon d'angle, son espacement intérieur, son ombre et son arrière-plan nouvellement peint.

```html
<p class="line-loose">
  <span class="box-clone p-x-2 bg-primary-container color-on-primary-container radius-ui">
    Texte en évidence qui s'enveloppe sur plusieurs lignes
  </span>
</p>
```

Le espacement intérieur vertical sur un élément en ligne ne se détache pas des lignes. Lorsque vous utilisez un fond et une bordure, augmentez la hauteur de ligne, par exemple avec [`line-loose`](/fr/utilities/typography/line-height/), pour éviter que les fragments ne se chevauchent.

## Limites

- La différence n'apparaît que lorsqu'un élément se brise en fragments, comme le texte en ligne qui s'enveloppe. Les deux classes ressemblent sur une ligne.
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Hauteur de ligne](/fr/utilities/typography/line-height/)
- [Marge intérieure](/fr/utilities/indents/padding/)
