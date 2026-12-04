---
title: "Anneau de sélection"
description: "Dessiner un anneau autour d'un élément avec une ombre et fixer sa largeur et sa couleur sans changer la taille de l'élément."
---

# Anneau de sélection

Les classes `ring-{n}` dessinent un anneau solide autour d'un élément en utilisant `box-shadow`. Les classes `ring-{color}` définissent sa couleur. L'anneau ne prend pas d'espace et laisse ses voisins en place. Utilisez-le pour marquer un plan, une carte ou une montre couleur sélectionnés.

Le Framework dessine le focus du clavier de manière cohérente entre les éléments. Laissez ceci au Framework au lieu de dessiner le focus avec les classes d’anneau (voir [Focus](/fr/guide/size-and-type/focus/) ).

## Exemple

### Largeur

Chaque échantillon liste sa classe de largeur en dessous. La classe `ring-primary` définit la couleur.

:::example {id="utilities/outline/ring" label="ring-0 … ring-4"}
:::

### Couleur

Chaque échantillon liste sa classe de couleur en dessous. La classe `ring-2` définit la largeur.

:::example {id="utilities/outline/ring-color" label="Couleurs des anneaux"}
:::

### États

Une bague sans préfixe marque un élément sélectionné. Utilisez `hover:` pour afficher l’anneau uniquement sous le pointeur. Passez la deuxième carte.

:::example {id="utilities/outline/ring-states" label="Sélection et plan :"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `ring-{value}` | `--sf-ring-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-outline-variant` | `--sf-ring-color: var(--sf-outline-variant)` | — |
| `ring-surface-{value}` | `--sf-ring-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-{value}-container` | `--sf-ring-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-{value}-container-strong` | `--sf-ring-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-on-surface` | `--sf-ring-color: var(--sf-on-surface)` | — |
| `ring-on-surface-variant` | `--sf-ring-color: var(--sf-on-surface-variant)` | — |
| `ring-{value}` | `--sf-ring-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `ring-offset-outline-variant` | `--sf-ring-offset-color: var(--sf-outline-variant)` | — |
| `ring-offset-surface-{value}` | `--sf-ring-offset-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `ring-offset-{value}-container` | `--sf-ring-offset-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-{value}-container-strong` | `--sf-ring-offset-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-on-surface` | `--sf-ring-offset-color: var(--sf-on-surface)` | — |
| `ring-offset-on-surface-variant` | `--sf-ring-offset-color: var(--sf-on-surface-variant)` | — |
| `ring-offset-{value}` | `--sf-ring-offset-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `ring-offset-1` | `--sf-ring-offset-width: var(--sf-line--border)` | — |
| `ring-offset-2` | `--sf-ring-offset-width: var(--sf-line--indicator)` | — |
| `ring-offset-3` | `--sf-ring-offset-width: var(--sf-a3)` | — |
| `ring-offset-4` | `--sf-ring-offset-width: var(--sf-a4)` | — |
| `ring-offset-0` | `--sf-ring-offset-width: var(--sf-0)` | — |
| `ring-1` | `---sf-ring-largeur : var(--sf-line--border); --sf-ring-shadow :
        (-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        mélange de couleur(
            dans le srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-largeur, 0px)
        var(--sf-ring-offset-color, transparent); ombre-case: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)`
| `ring-2` | `--sf-ring-largeur : var(--sf-line--indicator); --sf-ring-shadow :
        (-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        mélange de couleur(
            dans le srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-largeur, 0px)
        var(--sf-ring-offset-color, transparent); ombre-case: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)`
| `ring-0` | `---sf-ring-largeur : var(---sf-0); --sf-ring-shadow :
        (-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
        calc(var(--sf-ring-width) + var(--sf-ring-offset-width, 0px))
        mélange de couleur(
            dans le srgb,
            transparent,
            var(--sf-ring-color, var(--sf-focus--color, var(--sf-focus))))
            calc(var(--sf-ring--alpha, var(--sf-ring--alfa, 1)) * 100%)
        ),
        0 0 0 var(--sf-ring-offset-largeur, 0px)
        var(--sf-ring-offset-color, transparent); ombre-case: var(--sf-ring-shadow), var(--sf-place-shadow, 0 0 transparent)`

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `focus-visible:`, `focus:`, `hover:`. Exemple : `focus-visible:ring-transparent`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-outline` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-area` | `light-dark(var(--sf-neutral-98), var(--sf-neutral-10))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-surface-container` | `light-dark(var(--sf-neutral-50--alfa-12), var(--sf-neutral-90--alfa-12))` |
| `--sf-surface-veil` | `light-dark(var(--sf-black--alfa-8), var(--sf-white--alfa-8))` |
| `--sf-surface-container-strong` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |
| `--sf-surface-inverse` | `light-dark(var(--sf-neutral-20), var(--sf-neutral-90))` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-primary-outline` | `light-dark(var(--sf-primary-50), var(--sf-primary-60))` |
| `--sf-primary-container` | `light-dark(var(--sf-primary-50--alfa-12), var(--sf-primary-50--alfa-24))` |
| `--sf-primary-container-strong` | `light-dark(var(--sf-primary-50--alfa-24), var(--sf-primary-90--alfa-24))` |
| `--sf-secondary-outline` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-60))` |
| `--sf-secondary-container` | `light-dark(var(--sf-secondary-50--alfa-12), var(--sf-secondary-50--alfa-24))` |
| `--sf-secondary-container-strong` | `light-dark(var(--sf-secondary-50--alfa-24), var(--sf-secondary-90--alfa-24))` |
| `--sf-tertiary-outline` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-60))` |
| `--sf-tertiary-container` | `light-dark(var(--sf-tertiary-50--alfa-12), var(--sf-tertiary-50--alfa-24))` |
| `--sf-tertiary-container-strong` | `light-dark(var(--sf-tertiary-50--alfa-24), var(--sf-tertiary-90--alfa-24))` |
| `--sf-error-outline` | `light-dark(var(--sf-error-50), var(--sf-error-60))` |
| `--sf-error-container` | `light-dark(var(--sf-error-50--alfa-12), var(--sf-error-50--alfa-24))` |
| `--sf-error-container-strong` | `light-dark(var(--sf-error-50--alfa-24), var(--sf-error-90--alfa-24))` |
| `--sf-warning-outline` | `light-dark(var(--sf-warning-50), var(--sf-warning-60))` |
| `--sf-warning-container` | `light-dark(var(--sf-warning-50--alfa-12), var(--sf-warning-50--alfa-24))` |
| `--sf-warning-container-strong` | `light-dark(var(--sf-warning-50--alfa-24), var(--sf-warning-90--alfa-24))` |
| `--sf-success-outline` | `light-dark(var(--sf-success-50), var(--sf-success-60))` |
| `--sf-success-container` | `light-dark(var(--sf-success-50--alfa-12), var(--sf-success-50--alfa-24))` |
| `--sf-success-container-strong` | `light-dark(var(--sf-success-50--alfa-24), var(--sf-success-90--alfa-24))` |
| `--sf-info-outline` | `light-dark(var(--sf-info-50), var(--sf-info-60))` |
| `--sf-info-container` | `light-dark(var(--sf-info-50--alfa-12), var(--sf-info-50--alfa-24))` |
| `--sf-info-container-strong` | `light-dark(var(--sf-info-50--alfa-24), var(--sf-info-90--alfa-24))` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-0` | `0` |
| `--sf-ring-inset` | Définie par le thème |
| `--sf-focus--color` | `var(--sf-focus)` |
| `--sf-focus` | `light-dark(var(--sf-primary-50), var(--sf-primary-90))` |
| `--sf-ring--alpha` | Définie par le thème |
| `--sf-ring--alfa` | Définie par le thème |
| `--sf-place-shadow` | Définie par le thème |

## Utilisation

### Tracer un anneau

| Tâche | Classes |
| :--- | :--- |
| Largeur | `ring-1` par `ring-4` dessine un anneau de 1 à 4px. `ring-0` le retire |
| Couleur | `ring-primary`, `ring-error`, `ring-outline` et autres rôles |
| Anneau à l'intérieur de l'élément | [`ring-inset`](/fr/utilities/outline/ring-inset/) |
| Opacité | [`ring-opacity-*`](/fr/utilities/outline/ring-opacity/) |

Définir la largeur et la couleur ensemble. Sans classe de couleur, aucun anneau n'apparaît.

```html
<div class="ring-2 ring-primary radius-surface">Plan sélectionné</div>
```

### Conditions d’apparition de l’anneau

| Préfixe | Lorsqu'il s'applique |
| :--- | :--- |
| `hover:` | Lorsque le pointeur plane sur l'élément |
| `focus-visible:`, `focus:` | Sur le focus. Le framework dessine son propre indicateur de focus, donc évitez d'ajouter un anneau sur lui |

### Associer un anneau à une ombre

Une bague utilise `box-shadow`. Une classe d'anneau et une classe [ombre d'élément](/fr/utilities/shadows/element-shadow/) sur le même élément se surchargent mutuellement. La déclaration CSS plus tard gagne. Pour une carte avec une ombre et un anneau de sélection, ajouter un enveloppeur ou la mettre en évidence avec une classe [`outline-*`](/fr/utilities/outline/outline-color/).

## Limites

- Sans classe de couleur, la variable de couleur de l'anneau de base est vide. La couleur du texte ne sert pas de repli, donc l'anneau est invisible.
- Dans cette version, `ring-offset-{n}` ajoute la largeur de décalage à l'anneau sans créer un espace. La couleur `ring-offset-{color}` est assise sous l'anneau et est cachée. `ring-offset-0` supprime l'anneau entier. Pour un espace visible, utilisez un contour avec [`outline-offset-*`](/fr/utilities/outline/outline-offset/).
- Cette famille n'a pas de préfixes de largeur de la fenêtre.

## Voir aussi

- [Anneau intérieur](/fr/utilities/outline/ring-inset/)
- [Opacité de l’anneau](/fr/utilities/outline/ring-opacity/)
- [Couleur du contour](/fr/utilities/outline/outline-color/)
- [Focus](/fr/guide/size-and-type/focus/)
