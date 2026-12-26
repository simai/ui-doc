---
title: "Opacité"
description: "Faire translucide tout un élément, y compris son contenu."
---

# Opacité

Les classes `opacity-*` définissent l'opacité pour l'ensemble de l'élément : fond, texte, bordure et descendants. Utilisez-les pour muter un élément ou le révéler au survol.

## Exemple

### Échelle

Chaque étape numérique représente dix points de pourcentage d'opacité. `opacity-3` donne 30% d'opacité et `opacity-full` donne 100%.

:::example {id="utilities/filters/opacity" label="Niveaux d'opacité"}
:::

### Au survol

Passez sur le bouton pour le rendre opaque.

:::example {id="utilities/filters/opacity-hover" label="hover:opacity-full"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `opacity-1` | `opacity: var(--sf-opacity-10, 0.1)` | — |
| `opacity-2` | `opacity: var(--sf-opacity-20, 0.2)` | — |
| `opacity-3` | `opacity: var(--sf-opacity-30, 0.3)` | — |
| `opacity-4` | `opacity: var(--sf-opacity-40, 0.4)` | — |
| `opacity-5` | `opacity: var(--sf-opacity-50, 0.5)` | — |
| `opacity-6` | `opacity: var(--sf-opacity-60, 0.6)` | — |
| `opacity-7` | `opacity: var(--sf-opacity-70, 0.7)` | — |
| `opacity-8` | `opacity: var(--sf-opacity-80, 0.8)` | — |
| `opacity-9` | `opacity: var(--sf-opacity-90, 0.9)` | — |
| `opacity-full` | `opacity: 1` | — |
| `opacity-0` | `opacity: 0` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:opacity-1`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-opacity-10` | `10%` |
| `--sf-opacity-20` | `20%` |
| `--sf-opacity-30` | `30%` |
| `--sf-opacity-40` | `40%` |
| `--sf-opacity-50` | `50%` |
| `--sf-opacity-60` | `60%` |
| `--sf-opacity-70` | `70%` |
| `--sf-opacity-80` | `80%` |
| `--sf-opacity-90` | `90%` |

## Utilisation

### Échelle

| Classe | Jeton | Niveau d'opacité |
| :--- | :--- | ---: |
| `opacity-0` | — | 0 |
| `opacity-1` … `opacity-9` | `--sf-opacity-10` … `--sf-opacity-90` | 10% … 90% |
| `opacity-full` | — | 1 |

### Opacité de l'élément ou opacité de la couleur

`opacity-*` rend tout le contenu translucide, y compris le texte. Pour un fond translucide avec un texte opaque et à contraste élevé, utilisez un rôle de fond translucide (`bg-*-state-*` ou `bg-*-container` ).

```html
<button class="opacity-6 hover:opacity-full transition" type="button">En savoir plus</button>
```

## Limites

- Même chez `opacity-0`, l'élément occupe de l'espace, répond aux clics, peut recevoir la focus et est accessible aux lecteurs d'écran. Ajoutez [`pointer-events-none`](/fr/utilities/forms/pointer-events/) pour ignorer l'entrée du pointeur. Pour masquer complètement l'élément, retirez-le de la mise en page et de l'arbre d'accessibilité.
- Le texte perd le contraste sur un élément translucide. Vérifiez-le dans des thèmes clairs et sombres.
- Une valeur inférieure à `1` crée un contexte de empilement.

## Voir aussi

- [Opacité de l'élément](/fr/utilities/filters/filter-opacity/)
- [Opacité](/fr/guide/colour/transparency/)
- [Mode de fusion](/fr/utilities/filters/mix-blend-mode/)
