---
title: "Jointures des traits"
description: "Définissez la forme de la jointure entre deux segments d’un trait SVG."
---

# Jointures des traits

`linejoin-*` classe ensemble `stroke-linejoin`, la forme d'un coin joignant des segments de course SVG. Utilisez `linejoin-round` pour les icônes de ligne douce ou `linejoin-bevel` pour couper les coins pointus.

## Exemple

### Formes

Le même angle aigu avec un coup épais.

:::example {id="utilities/svg/svg-stroke-line-join" label="Formes de jointure du trait"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `linejoin-miter` | `stroke-linejoin: miter` | — |
| `linejoin-arcs` | `stroke-linejoin: arcs` | — |
| `linejoin-bevel` | `stroke-linejoin: bevel` | — |
| `linejoin-miter-clip` | `stroke-linejoin: miter-clip` | — |
| `linejoin-round` | `stroke-linejoin: round` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez une forme

| Classe | Coin |
| :--- | :--- |
| `linejoin-miter` | Aigu (par défaut) |
| `linejoin-round` | Arrondi |
| `linejoin-bevel` | Bête |
| `linejoin-miter-clip` | Sharp, coupé si le point s'étend trop loin |
| `linejoin-arcs` | Extensionne les courbes des segments avec des arcs |

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2 linecap-round linejoin-round" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

La propriété est héritée. Appliquez la classe à `<svg>` pour affecter chaque forme à l'intérieur.

## Limites

- Le support du navigateur pour `linejoin-miter-clip` et `linejoin-arcs` varie. Dans le Chromium, ils n'ont aucun effet et le coin se transforme en `linejoin-miter`.
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Extrémités des traits](/fr/utilities/svg/svg-stroke-line-cap/)
- [Épaisseur du trait](/fr/utilities/svg/svg-stroke-width/)
