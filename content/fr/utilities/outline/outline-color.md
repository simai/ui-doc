---
title: "Couleur du contour"
description: "Définissez la couleur du contour avec un rôle thématique, y compris sur le survol, le focus et appuyez sur."
---

# Couleur du contour

Les classes `outline-{color}` définissent `outline-color`. Le contour dessine en dehors de la bordure sans prendre l'espace de mise en page. Pairer une couleur de contour avec la largeur et les classes de style pour mettre en évidence un élément sans déplacer ses voisins.

## Exemple

### Rôles

Chaque échantillon liste sa classe de couleur en dessous. Les classes `outline outline-2` permettent le contour et `outline-offset-2` le déplace loin de la bordure.

:::example {id="utilities/outline/outline-color" label="Rôles de couleur de l'ensemble"}
:::

### États

Un préfixe applique la couleur uniquement dans l'état correspondant. Passez sur le premier bouton, appuyez sur Tab pour mettre le second à l'ordre et appuyez sur et maintenez le troisième.

:::example {id="utilities/outline/outline-color-states" label="hover:, focus-visible: et active:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `outline-transparent` | `outline-color: var(--sf-transparent)` | — |
| `outline-current` | `outline-color: var(--sf-current)` | — |
| `outline-outline` | `outline-color: var(--sf-outline)` | — |
| `outline-outline-variant` | `outline-color: var(--sf-outline-variant)` | — |
| `outline-primary` | `outline-color: var(--sf-primary-outline)` | — |
| `outline-secondary` | `outline-color: var(--sf-secondary-outline)` | — |
| `outline-tertiary` | `outline-color: var(--sf-tertiary-outline)` | — |
| `outline-error` | `outline-color: var(--sf-error-outline)` | — |
| `outline-warning` | `outline-color: var(--sf-warning-outline)` | — |
| `outline-success` | `outline-color: var(--sf-success-outline)` | — |
| `outline-info` | `outline-color: var(--sf-info-outline)` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `active:`, `focus-visible:`, `focus:`, `hover:`. Exemple : `active:outline-transparent`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |

## Utilisation

| Cas d'utilisation | Classe |
| :--- | :--- |
| Ébauche subtile | `outline-outline-variant` |
| Contour neutre de renom | `outline-outline` |
| Mise en évidence ou sélection | `outline-primary` |
| État | `outline-error`, `outline-warning`, `outline-success` |
| Couleur du texte | `outline-current` |
| Contour invisible | `outline-transparent` |

Un style de contour par défaut est `none`. La classe de noyau `outline` permet un contour solide 1px `outline-variant`. Utilisez une classe de couleur pour surpasser sa couleur et une classe [largeur](/fr/utilities/outline/outline-width/) pour changer sa largeur.

```html
<div class="outline outline-2 outline-offset-2 outline-primary radius-surface">Carte sélectionnée</div>
```

### Focus

Le noyau dessine la focus du clavier ( `:focus-visible` ) avec un contour basé sur les jetons `--sf-focus--*`. Utilisez `focus-visible:outline-*` pour changer cette couleur sur un élément. Changez les jetons pour un ajustement à l'échelle du projet.

## Limites

- `focus:` répond également aux clics de souris. Utilisez `focus-visible:` pour le focus du clavier.
- Cette famille n'a pas de préfixes de largeur de la fenêtre.
- Dans les navigateurs modernes, le contour suit l'élément. Les coins arrondis. Dans les navigateurs plus anciens, il reste rectangulaire.

## Voir aussi

- [Épaisseur du contour](/fr/utilities/outline/outline-width/)
- [Style du contour](/fr/utilities/outline/outline-style/)
- [Décalage du contour](/fr/utilities/outline/outline-offset/)
- [Focus](/fr/guide/size-and-type/focus/)
