---
title: "Origine de la transformation"
description: "Définissez le point autour duquel un élément tourne, écaille ou se déforme : son centre, un côté ou un coin."
---

# Origine de la transformation

Les classes `origin-*` définissent `transform-origin`, le point qui reste fixe pendant la rotation, l'échelle ou la flèche. L'origine par défaut est le centre. Utilisez ces classes pour faire tourner un élément autour d'un coin ou l'étendre d'un bord, comme une ouverture déroulante de son déclencheur.

## Exemple

### Rotation

Chaque échantillon est tourné 15° ( `rotate-15` ). Le contour tiret marque sa position originale. Chaque étiquette donne la classe d'origine pour le coin ou le côté qui reste fixe.

:::example {id="utilities/transform/transform-origin" label="Origine de rotation"}
:::

### Échelle

Chaque échantillon est étalonné vers une origine différente (`scale-1/4`).

:::example {id="utilities/transform/transform-origin-scale" label="Origine de l'échelle"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `origin-center` | `transform-origin: center` | — |
| `origin-top` | `transform-origin: top` | — |
| `origin-top-inline-end` | `transform-origin: top right` | — |
| `origin-inline-end` | `transform-origin: right` | — |
| `origin-bottom-inline-end` | `transform-origin: bottom right` | — |
| `origin-bottom` | `transform-origin: bottom` | — |
| `origin-bottom-inline-start` | `transform-origin: bottom left` | — |
| `origin-inline-start` | `transform-origin: left` | — |
| `origin-top-inline-start` | `transform-origin: top left` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez une origine

| Classe | Origine |
| :--- | :--- |
| `origin-center` | Centre (par défaut) |
| `origin-top`, `origin-bottom` | Point médian du bord supérieur ou inférieur |
| `origin-inline-start`, `origin-inline-end` | Point médian du bord gauche ou droit |
| `origin-top-inline-start`, `origin-top-inline-end` | En haut à gauche ou en haut à droite |
| `origin-bottom-inline-start`, `origin-bottom-inline-end` | Coin inférieur gauche ou inférieur droit |

### Déployer un menu depuis son déclencheur

Placez l’origine de la transformation sur le bord supérieur d’un menu situé sous son bouton. Le menu grandira ainsi vers le bas à partir de ce bouton :

```html
<div class="origin-top transition-transform scale-1/2">…</div>
```

## Limites

- `inline-start` et `inline-end` utilisent les côtés physiques `left` et `right`. Ils gardent ces positions dans les mises en page de droite à gauche.
- L’origine seule ne déplace pas l’élément. Associez-la à une rotation, un changement d’échelle ou une inclinaison.
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Rotation](/fr/utilities/transform/transform-rotate/)
- [Échelle](/fr/utilities/transform/transform-scale/)
- [Inclinaison](/fr/utilities/transform/transform-skew/)
