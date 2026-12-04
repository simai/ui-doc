---
title: "Couleur des rayures"
description: "Appliquer un rôle de couleur de thème sur les lignes d'un fond rayé."
---

# Couleur des rayures

Les classes `stripe-{color}` définissent la couleur des lignes dessinées par les classes [motif à bandes](/fr/utilities/stripes/stripes/). Utilisez des couleurs subtiles pour un cache-place et des couleurs d'accent pour une zone surlignée.

## Exemple

Chaque échantillon liste sa classe de couleur en dessous. Les classes `stripe-3 stripe-size-4` définissent le motif et l'espacement.

:::example {id="utilities/stripes/stripes-color" label="Couleurs de rayures"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `stripe-transparent` | `--sf-stripe--color: var(--sf-transparent)` | — |
| `stripe-current` | `--sf-stripe--color: var(--sf-current)` | — |
| `stripe-inherit` | `--sf-stripe--color: var(--sf-inherit)` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |

## Utilisation

| Tâche | Classes |
| :--- | :--- |
| Lignes principales | `stripe-on-surface`, `stripe-primary`, `stripe-secondary`, `stripe-tertiary` |
| Lignes subtiles | `stripe-surface-container-strong`, `stripe-primary-container`, `stripe-secondary-container`, `stripe-tertiary-container` |
| Couleur du texte | `stripe-current` |
| Masquer les lignes tout en gardant la classe de motif | `stripe-transparent` |

La classe définit `--sf-stripe--color`. Sans classe de couleur, les lignes utilisent `surface-inverse`.

```html
<div class="stripe-4 stripe-size-4 stripe-primary-container h-e0"></div>
```

## Limites

- `stripe-inherit` prend la valeur variable Õs du parent, tout comme un élément sans classe de couleur.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Rayures](/fr/utilities/stripes/stripes/)
- [Taille des rayures](/fr/utilities/stripes/stripes-size/)
