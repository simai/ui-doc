---
title: "Rotation"
description: "Roter un élément de 1° à 180° pour les étiquettes, flèches et icônes angleées."
---

# Rotation

Les classes `rotate-*` font pivoter un élément dans le sens des aiguilles d'une montre par le nombre de degrés spécifié. Utilisez-les pour changer la direction des flèches et des chevrons, les étiquettes d'inclinaison, ou donner aux cartes une légère inclinaison informelle.

## Exemple

### Échelle

Le contour tiret marque la position originale. Chaque échantillon tourne autour de son centre et est étiqueté avec sa classe.

:::example {id="utilities/transform/transform-rotate" label="Angles de rotation"}
:::

### Au survol

Le préfixe `hover:` fait tourner l'élément pendant que le pointeur est sur lui. Passez sur les échantillons. `transition-transform` lissage le mouvement.

:::example {id="utilities/transform/transform-rotate-hover" label="Rotation au survol"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:rotate-0`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez un angle

`rotate-1` par `rotate-5` donnent une légère inclinaison. `rotate-15` et `rotate-45` donnent une inclinaison plus prononcée. `rotate-90` et `rotate-180` réorientent une icône. Le nombre dans le nom de classe est l'angle en degrés.

### Faire pivoter une flèche de dépliage

Roter un chevron de divulgation au survol ou avec une classe appliquée par un script:

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_plus</span>
```

Utilisez les classes [Transformer l'origine](/fr/utilities/transform/transform-origin/) pour définir le point de rotation.

## Limites

- Les classes de rotation, d'échelle, de skew et de traduction définissent chacun l'ensemble de la propriété `transform`. Un seul prend effet sur un élément, donc `rotate-45 scale-2` ne peut pas appliquer à la fois la rotation et l'échelle. Seuls les traductions `x` et `y` se combinent.
- Les transformations conservent les positions de mise en page originales. Un élément agrandi ou pivoté peut chevaucher ses voisins.
- Les angles de rotation négatifs ne sont pas disponibles. Définir la rotation dans le sens antihoraire dans les styles de projet.
- Seul le préfixe `hover:` est disponible. Il n'y a pas de préfixe de viewport.

## Voir aussi

- [Origine de la transformation](/fr/utilities/transform/transform-origin/)
- [Échelle](/fr/utilities/transform/transform-scale/)
- [Propriétés de transition](/fr/utilities/animation/animation-transition-property/)
