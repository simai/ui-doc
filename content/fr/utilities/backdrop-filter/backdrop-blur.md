---
title: "Flou de l’arrière-plan"
description: "Floutez ce qui se trouve derrière un élément pour créer un effet de verre dépoli."
---

# Flou de l’arrière-plan

Les classes `backdrop-blur-*` floutent tout ce qui se trouve derrière un élément, tandis que l’élément et son contenu restent nets. Utilisez-les pour un panneau ou un en-tête superposé à une image ou à une zone défilante.

## Exemple

### Échelle

Dans chaque exemple, la classe s’applique à l’élément délimité par un contour au centre. L’image change uniquement à l’intérieur du contour. `backdrop-blur` et `backdrop-blur-medium` produisent le même effet.

:::example {id="utilities/backdrop-filter/backdrop-blur" label="Niveaux de flou de l’arrière-plan"}
:::

### Au survol

Survolez l’image pour flouter l’arrière-plan à l’intérieur du contour.

:::example {id="utilities/backdrop-filter/backdrop-blur-hover" label="hover:backdrop-blur-large"}
:::

### Panneau en verre dépoli

Sur le même panneau, combinez un fond translucide du thème avec un flou et une saturation de l’arrière-plan.

:::example {id="utilities/backdrop-filter/backdrop-blur-combined" label="Combiner les filtres d’arrière-plan"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `backdrop-blur-small` | `--sf-backdrop-blur: blur(var(--sf-blur-small)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-medium` | `--sf-backdrop-blur: blur(var(--sf-blur-medium)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-large` | `--sf-backdrop-blur: blur(var(--sf-blur-large)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |
| `backdrop-blur-none` | `--sf-backdrop-blur: blur(var(--sf-blur-none)); backdrop-filter: var(--sf-backdrop-blur, ) var(--sf-backdrop-brightness, ) var(--sf-backdrop-contrast, ) var(--sf-backdrop-grayscale, ) var(--sf-backdrop-hue-rotate, ) var(--sf-backdrop-invert, ) var(--sf-backdrop-opacity, ) var(--sf-backdrop-saturate, ) var(--sf-backdrop-sepia, )` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:backdrop-blur-small`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-backdrop-brightness` | Définie par le thème |
| `--sf-backdrop-contrast` | Définie par le thème |
| `--sf-backdrop-grayscale` | Définie par le thème |
| `--sf-backdrop-hue-rotate` | Définie par le thème |
| `--sf-backdrop-invert` | Définie par le thème |
| `--sf-backdrop-opacity` | Définie par le thème |
| `--sf-backdrop-saturate` | Définie par le thème |
| `--sf-backdrop-sepia` | Définie par le thème |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Utilisation

### Choisissez un niveau

| Classe | Jeton | Rayon |
| :--- | :--- | ---: |
| `backdrop-blur-none` | `--sf-blur-none` | 0 |
| `backdrop-blur-small` | `--sf-blur-small` | 2px |
| `backdrop-blur`, `backdrop-blur-medium` | `--sf-blur-medium` | 4px |
| `backdrop-blur-large` | `--sf-blur-large` | 8px |

Ces valeurs supposent `1rem = 16px`. [Flou de l’élément](/fr/utilities/filters/filter-blur/) utilise les mêmes jetons.

### Panneau en verre dépoli

Appliquez un fond translucide pour conserver le contraste du texte. Le flou atténue les détails en arrière-plan.

```html
<header class="sticky top-0 bg-surface-container-strong backdrop-blur-large backdrop-saturate-3">…</header>
```

Plusieurs familles de filtres d’arrière-plan peuvent agir sur un même élément. Une classe `hover:` ajoute son effet aux autres.

## Limites

- L’effet est visible à travers un fond transparent ou translucide. Un fond opaque masque tout ce qui se trouve derrière lui.
- Les réglages des filtres d’arrière-plan se transmettent aux descendants. Un élément imbriqué de classe `backdrop-*` reçoit aussi les fonctions de filtrage de son ancêtre. Par exemple, `backdrop-sepia` dans `backdrop-blur` applique à la fois le sépia et le flou.
- Toute valeur crée un contexte d’empilement et un bloc englobant pour les descendants avec `position: fixed`.

## Voir aussi

- [Flou de l’élément](/fr/utilities/filters/filter-blur/)
- [Luminosité de l’arrière-plan](/fr/utilities/backdrop-filter/backdrop-brightness/)
- [Saturation de l’arrière-plan](/fr/utilities/backdrop-filter/backdrop-saturate/)
