---
title: "Échelle"
description: "Étalonner un élément de manière uniforme ou le long d'un axe pour les effets de rétroaction et d'entrée."
---

# Échelle

Les classes `scale-*` rétrécissent ou agrandir un élément autour de son centre, préservant son espace dans la mise en page. Utilisez-les pour les retours de hover sur les cartes et boutons, effets d'entrée, ou compression le long d'un axe.

## Exemple

### Échelle

Le contour en tirets montre l'élément non étalé. Chaque échantillon est étiqueté avec sa classe.

:::example {id="utilities/transform/transform-scale" label="Échelle des étapes"}
:::

### Axe unique

`scale-x-*` ne change que la largeur. `scale-y-*` change seulement la hauteur.

:::example {id="utilities/transform/transform-scale-axis" label="Échelle le long d'un axe"}
:::

### Au survol

Le préfixe `hover:` balance l'élément alors que le pointeur est sur lui. Passez sur les échantillons. `transition-transform` lissage le mouvement.

:::example {id="utilities/transform/transform-scale-hover" label="Échelle au survol stationnaire"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:scale-0`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Échelle

Le numéro d'étape identifie un préréglage plutôt qu'un multiplicateur. Les étapes inférieures à 1 rétrécissent l'élément. Les étapes supérieures à 1 l'agrandir.

| Étape | Échelle |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*`, `scale-x-*` et `scale-y-*` utilisent les mêmes étapes. `scale-2` ou `scale-3` est suffisant pour le retour d'information. `scale-1/2` fonctionne pour un effet pressé.

```html
<div class="transition-transform hover:scale-2">Carte</div>
```

### Cacher et afficher

`scale-0` réduit l'élément à un point tout en conservant son espace de mise en page et l'exposant aux lecteurs d'écran. Combinez la transformation avec [visibilité](/fr/utilities/layout/visibility/) lorsque vous avez besoin de le cacher complètement.

## Limites

- Les classes de rotation, d'échelle, de skew et de traduction définissent chacun l'ensemble de la propriété `transform`. Un seul prend effet sur un élément, donc `rotate-45 scale-2` ne peut pas appliquer à la fois la rotation et l'échelle. Seuls les traductions `x` et `y` se combinent.
- Les transformations conservent les positions de mise en page originales. Un élément agrandi ou pivoté peut chevaucher ses voisins.
- L'élargissement étire l'élément rendu. Chez `scale-4`, les petites lignes et le texte peuvent apparaître flous.
- Seul le préfixe `hover:` est disponible. Il n'y a pas de préfixe de viewport.

## Voir aussi

- [Origine de la transformation](/fr/utilities/transform/transform-origin/)
- [Rotation](/fr/utilities/transform/transform-rotate/)
- [Propriétés de transition](/fr/utilities/animation/animation-transition-property/)
