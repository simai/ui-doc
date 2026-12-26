---
title: "Couleur de la décoration du texte"
description: "Couleurs souligne et autres lignes de décoration de texte avec un rôle thématique."
---

# Couleur de la décoration du texte

Les classes `decoration-*` définissent la couleur de la ligne indépendamment de la couleur du texte. Utilisez-les pour mettre en évidence la ligne avec un rôle accent ou statut tout en conservant la couleur du texte régulière.

## Exemple

### Rôles

Rôles d'accent et de statut sur le texte souligné.

:::example {id="utilities/text-formatting/text-decoration-color" label="Rôles d'aptitude et de statut"}
:::

### Valeurs particulières

`decoration-current` utilise la couleur du texte pour la ligne. `decoration-transparent` masque la ligne sans modifier la mise en page.

:::example {id="utilities/text-formatting/text-decoration-color-keywords" label="decoration-current, decoration-transparent"}
:::

### États

Un préfixe change la couleur de la ligne uniquement dans cet état. Passez le premier lien, concentrez le second avec Tab, puis appuyez sur le troisième.

:::example {id="utilities/text-formatting/text-decoration-color-states" label="hover:, concentration: et actif:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `decoration-inherit` | `text-decoration-color: var(--sf-inherit)` | — |
| `decoration-current` | `text-decoration-color: var(--sf-current)` | — |
| `decoration-transparent` | `text-decoration-color: var(--sf-transparent)` | — |
| `decoration-primary` | `text-decoration-color: var(--sf-primary)` | — |
| `decoration-secondary` | `text-decoration-color: var(--sf-secondary)` | — |
| `decoration-tertiary` | `text-decoration-color: var(--sf-tertiary)` | — |
| `decoration-error` | `text-decoration-color: var(--sf-error)` | — |
| `decoration-warning` | `text-decoration-color: var(--sf-warning)` | — |
| `decoration-success` | `text-decoration-color: var(--sf-success)` | — |
| `decoration-info` | `text-decoration-color: var(--sf-info)` | — |

[Conditions](/fr/guide/utilities/conditions/). Aucun préfixe de largeur d’écran. Les préfixes d’état disponibles sont `active:`, `focus:` et `hover:`, par exemple `active:decoration-inherit`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-inherit` | `inherit` |
| `--sf-current` | `currentColor` |
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilisation

Appliquer la classe de couleur sur une ligne existante, comme un lien souligné ou un élément avec `underline`. Ces rôles proviennent du groupe `outline` pour les lignes et les graphiques.

```html
<a class="underline decoration-primary hover:decoration-current" href="/en/">Documentation</a>
<span class="underline decoration-wavy decoration-error">type</span>
```

Pairez `decoration-transparent` avec `hover:decoration-*` pour révéler la ligne uniquement sur le survol.

## Limites

- `decoration-inherit` utilise la couleur du texte. La variable `--sf-inherit` avec la valeur `inherit` ne passe pas la couleur de la ligne mère à la propriété.
- `decoration-current` lit `--sf-currentColor`, que le thème ne déclare pas. La ligne utilise toujours la couleur de texte, par défaut de la propriété.
- Utilisez le texte ou une icône à côté de la couleur de la ligne pour indiquer une erreur.

## Voir aussi

- [Traits de décoration du texte](/fr/utilities/text-formatting/text-decoration/)
- [Couleur du texte](/fr/utilities/text-formatting/text-color/)
- [Rôles de couleur](/fr/guide/colour/colour-roles/)
