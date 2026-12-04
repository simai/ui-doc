---
title: "Couleur du curseur de saisie"
description: "Appliquez un rôle de couleur du thème au curseur de saisie clignotant des champs et des zones de texte."
---

# Couleur du curseur de saisie

Les classes `caret-*` définissent `caret-color`, la couleur de l'indicateur d'insertion de texte clignotant. Utilisez-les pour correspondre à l'accent du champ ou mettre en évidence un champ avec une erreur.

## Exemple

Cliquez dans un champ pour voir le clignotement du soin dans sa couleur assignée. `caret-transparent` le cache.

:::example {id="utilities/forms/caret-color" label="Couleur du curseur de saisie"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `caret-transparent` | `caret-color: var(--sf-transparent)` | — |
| `caret-current` | `caret-color: var(--sf-current)` | — |
| `caret-on-surface` | `caret-color: var(--sf-on-surface)` | — |
| `caret-primary` | `caret-color: var(--sf-primary)` | — |
| `caret-secondary` | `caret-color: var(--sf-secondary)` | — |
| `caret-tertiary` | `caret-color: var(--sf-tertiary)` | — |
| `caret-error` | `caret-color: var(--sf-error)` | — |
| `caret-warning` | `caret-color: var(--sf-warning)` | — |
| `caret-success` | `caret-color: var(--sf-success)` | — |
| `caret-info` | `caret-color: var(--sf-info)` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilisation

Le soin correspond habituellement à la bordure de mise en valeur du champ ou à la couleur du statut :

```html
<input class="border border-error caret-error" aria-invalid="true">
```

Par défaut, le curé utilise la couleur de texte du champ. Définissez `caret-current` pour demander explicitement cette couleur, par exemple à l'intérieur d'un bloc avec une couleur du curé personnalisé.

## Limites

- Cette famille n'a pas de préfixe de point de rupture ou d'état. Le caret apparaît uniquement dans le champ focalisé, donc il n'a pas besoin de préfixe `focus:`.
- `caret-transparent` cache le point d'insertion. Utilisez-le uniquement lorsque un autre indicateur montre la position, comme dans un champ avec un soin personnalisé.

## Voir aussi

- [Couleur d’accentuation](/fr/utilities/forms/accent-color/)
- [Couleur du texte indicatif](/fr/utilities/forms/placeholder-color/)
- [Champs d'entrée](/fr/components/forms/inputs/)
