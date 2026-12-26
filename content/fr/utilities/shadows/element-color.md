---
title: "Couleur de l'ombre de la boîte"
description: "Les ombres d'éléments colorés sont retirées le 2027-01-01. Apprenez à utiliser les ombres neutres."
---

# Couleur de l'ombre de la boîte

SIMAI Framework abandonnera `shadow-{color}` après le **1ᵉʳ janvier 2027**, sans remplacement direct. Le système d’ombres emploie des teintes neutres. Un halo coloré évoque le focus ou un état : utilisez un [bague](/fr/utilities/outline/ring/) pour le focus et la couleur propre de l’élément pour l’état. Jusqu’à cette date, la classe colore toujours les deux couches d’ombre dessinées par les classes [ombre d'élément](/fr/utilities/shadows/element-shadow/). Évitez ces classes de couleur dans le nouveau balisage.

## Exemple

### Couleur sur une ombre de surface

Chaque échantillon énumère sa classe de couleur en dessous. La classe `shadow-overlay` dessine l'ombre.

:::example {id="utilities/shadows/element-color" label="Couleurs des ombres"}
:::

### États

Un préfixe change la couleur de l'ombre uniquement dans l'état correspondant. Passez sur le bouton, puis appuyez sur et maintenez-le enfoncée.

:::example {id="utilities/shadows/element-color-states" label="survol: et actif:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `shadow-primary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-primary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-secondary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-secondary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-tertiary` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-tertiary) var(--sf-shadow--alfa-shade))` | — |
| `shadow-error` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-error) var(--sf-shadow--alfa-shade))` | — |
| `shadow-warning` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-warning) var(--sf-shadow--alfa-shade))` | — |
| `shadow-success` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-success) var(--sf-shadow--alfa-shade))` | — |
| `shadow-info` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-info) var(--sf-shadow--alfa-shade))` | — |
| `shadow-on-surface` | `--sf-shadow-key-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-fill)); --sf-shadow-ambient-color: color-mix(in srgb, var(--sf-transparent), var(--sf-on-surface) var(--sf-shadow--alfa-shade))` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `active:`, `hover:`. Exemple : `active:shadow-primary`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-shadow--alfa-fill` | `24%` |
| `--sf-shadow--alfa-shade` | `8%` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |

## Utilisation

Choisissez un traitement pour le but que l'ombre colorée a servi:

| Objet | Traitement |
| :--- | :--- |
| Mettre en évidence une carte sélectionnée | `primary-container` remplit ou une bordure dans une couleur de rôle |
| Indiquez le centre d'intérêt | [Anneau](/fr/utilities/outline/ring/) |
| Indiquez l'état (erreur ou succès) | Couleur de l'élément arrière-plan, bordure ou icône |
| Levez un bouton d'accent | Ombre neutre `shadow-raised` |

Pour le tableau de migration de la classe ombre, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#nouveaux-noms-des-ombres).

## Limites

- Cette classe ne change que `--sf-shadow-key-color` et `--sf-shadow-ambient-color` sur l'élément. Appliquez-le avec une classe d'ombre pour dessiner l'ombre.
- Cette couleur n'affecte pas [ombres de chute](/fr/utilities/shadows/drop-shadow/). Leurs classes de couleur séparées sont retirées à la même date.

## Voir aussi

- [Ombre de la boîte](/fr/utilities/shadows/element-shadow/)
- [Surfaces et ombres](/fr/guide/colour/elevation/)
