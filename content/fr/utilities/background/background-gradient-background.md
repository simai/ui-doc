---
title: "Dégradé de fond"
description: "Définir les couleurs d'arrêt de gradient des rôles de thème en utilisant les classes gr1-, gr2- et gr3-."
---

# Dégradé de fond

`gr1-*`, `gr2-*` et `gr3-*` définissent les couleurs de premier, deuxième et troisième gradients d'arrière-plan. Une classe de type dessine le gradient : `gr-line-*`, `gr-radial-*`, `gr-conic-*`, ou `bg-gradient-to-*`. Utilisez ces classes pour prendre les couleurs d'arrêt des rôles de thème.

## Exemple

### Deux points d’arrêt

Chaque échantillon montre un dégradé linéaire `gr-line-2` avec une paire de couleurs différente. Les classes apparaissent sous.

:::example {id="utilities/background/background-gradient-background" label="gr1- et gr2- avec gr-line-2"}
:::

### Trois points d’arrêt

Les mêmes trois couleurs en gradients linéaires, radiaux et coniques.

:::example {id="utilities/background/background-gradient-background-three" label="gr1-, gr2- et gr3- dans les dégradés à trois couleurs"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|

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
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-2` | `light-dark(var(--sf-neutral-95), var(--sf-neutral-15))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |

## Utilisation

### Comment ça marche

La classe de couleur définit une variable que le type de gradient lit :

| Classe de couleur | Variable | Arrêtez |
| :--- | :--- | :--- |
| `gr1-*` | `--sf-gradient--color-1` | Première |
| `gr2-*` | `--sf-gradient--color-2` | Deuxième |
| `gr3-*` | `--sf-gradient--color-3` | Troisième |

`from-*`, `via-*` et `to-*` écrire sur les mêmes variables. Choisissez une notation et utilisez-la régulièrement sur la page.

```html
<div class="gr-line-2 gr1-primary gr2-tertiary h-e0"></div>
<div class="gr-radial-3 gr1-primary gr2-warning gr3-success h-e0"></div>
```

### Couleurs disponibles

Les valeurs disponibles incluent `transparent`, `current`, `inherit`, les surfaces `surface-0` à travers `surface-2`, `on-surface`, les accents `primary`, `secondary` et `tertiary` et leurs conteneurs et les statuts `success` et `warning`.

## Limites

- Une classe de couleur nécessite un type de gradient pour dessiner un gradient.
- Les variables de gradient héritent. Un élément niché avec un type de gradient mais aucune couleur utilise ses couleurs parent.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Type de dégradé](/fr/utilities/background/background-gradient-type/)
- [Points d’arrêt du dégradé](/fr/utilities/background/background-gradient-stops/)
- [Zone de peinture de l’arrière-plan](/fr/utilities/background/background-clip/)
