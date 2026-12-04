---
title: "Couleur du trait"
description: "Définissez les couleurs des traits SVG en utilisant les rôles de bordure de thème."
---

# Couleur du trait

Les classes `stroke-*` définissent `stroke`, la couleur des contours des formes SVG, en utilisant les rôles de bordure de thème. Utilisez-les pour les icônes de ligne, les diagrammes et les graphiques.

## Exemple

### Rôles

:::example {id="utilities/svg/svg-stroke-color" label="Couleurs des traits"}
:::

### Au survol

Passez sur le cercle pour changer sa course à la couleur `primary`.

:::example {id="utilities/svg/svg-stroke-color-hover" label="hover:stroke-primary"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `stroke-transparent` | `stroke: var(--sf-transparent)` | — |
| `stroke-current` | `stroke: var(--sf-current)` | — |
| `stroke` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-outline` | `stroke: var(--sf-outline)` | — |
| `stroke-outline-variant` | `stroke: var(--sf-outline-variant)` | — |
| `stroke-primary` | `stroke: var(--sf-primary)` | — |
| `stroke-secondary` | `stroke: var(--sf-secondary)` | — |
| `stroke-tertiary` | `stroke: var(--sf-tertiary)` | — |
| `stroke-error` | `stroke: var(--sf-error)` | — |
| `stroke-warning` | `stroke: var(--sf-warning)` | — |
| `stroke-success` | `stroke: var(--sf-success)` | — |
| `stroke-info` | `stroke: var(--sf-info)` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:stroke-transparent`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilisation

### Choisissez un rôle

| Classe | Rôle |
| :--- | :--- |
| `stroke`, `stroke-outline-variant` | Bordure subtile: `--sf-outline-variant` |
| `stroke-outline` | Bordure principale: `--sf-outline` |
| `stroke-primary`, `stroke-secondary`, `stroke-tertiary` | Bordure de rôle d'accent, comme `--sf-primary-outline` |
| `stroke-error`, `stroke-warning`, `stroke-success` | Bordure des rôles statutaires |
| `stroke-current` | Couleur du texte |
| `stroke-transparent` | Pas de course visible |

Les couleurs des traits utilisent des rôles de bordure ( `--sf-outline-*` ). Par exemple, `stroke-primary` correspond à la bordure d'un champ d'accent, qui peut différer de `fill-primary`.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limites

- Cette famille n'a pas de préfixes de largeur.

## Voir aussi

- [Épaisseur du trait](/fr/utilities/svg/svg-stroke-width/)
- [Couleur de remplissage](/fr/utilities/svg/svg-fill-color/)
- [Couleur de la bordure](/fr/utilities/border/border-color/)
