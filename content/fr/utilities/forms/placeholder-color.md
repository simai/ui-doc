---
title: "Couleur du texte indicatif"
description: "Colorez le texte indicatif d’un champ vide à l’aide d’un rôle du thème, y compris au survol et à la prise de focus."
---

# Couleur du texte indicatif

Les classes `placeholder-*` définissent la couleur du texte `::placeholder` qui apparaît dans un champ vide. Utilisez-les pour garder les marqueurs de place lisibles sur un fond personnalisé ou pour refléter l'état du champ.

## Exemple

### Rôles de couleur

La légende sous chaque champ montre sa classe de marqueur de place. Un champ avec `bg-primary` utilise le rôle correspondant `placeholder-on-primary`.

:::example {id="utilities/forms/placeholder-color" label="Couleurs des places par rôle"}
:::

### Survol et focus

Un préfixe d'état limite la couleur à cet état. Passez sur le premier champ. Cliquez sur le second champ pour cacher son marqueur de place.

:::example {id="utilities/forms/placeholder-color-states" label="hover:placeholder-* et focus:placeholder-*"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `placeholder-{value}` | `.placeholder-{value}::-webkit-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-moz-placeholder { color: var(--sf-{value}) }; .placeholder-{value}:-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::-ms-input-placeholder { color: var(--sf-{value}) }; .placeholder-{value}::placeholder { color: var(--sf-{value}) }` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}` | `.placeholder-on-{value}::-webkit-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-moz-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}:-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::-ms-input-placeholder { color: var(--sf-on-{value}) }; .placeholder-on-{value}::placeholder { color: var(--sf-on-{value}) }` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-surface-{value}` | `.placeholder-on-surface-{value}::-webkit-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-moz-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}:-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::-ms-input-placeholder { color: var(--sf-on-surface-{value}) }; .placeholder-on-surface-{value}::placeholder { color: var(--sf-on-surface-{value}) }` | `fixed`, `variant`, `inverse`, `disabled` |
| `placeholder-on-surface-inverse-fixed` | `.placeholder-on-surface-inverse-fixed::-webkit-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-moz-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed:-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::-ms-input-placeholder { color: var(--sf-on-surface-inverse-fixed) }; .placeholder-on-surface-inverse-fixed::placeholder { color: var(--sf-on-surface-inverse-fixed) }` | — |
| `placeholder-on-{value}-container` | `.placeholder-on-{value}-container::-webkit-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-moz-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container:-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::-ms-input-placeholder { color: var(--sf-on-{value}-container) }; .placeholder-on-{value}-container::placeholder { color: var(--sf-on-{value}-container) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `placeholder-on-{value}-container-graphic` | `.placeholder-on-{value}-container-graphic::-webkit-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-moz-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic:-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::-ms-input-placeholder { color: var(--sf-on-{value}-container-graphic) }; .placeholder-on-{value}-container-graphic::placeholder { color: var(--sf-on-{value}-container-graphic) }` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |

Pour les noms de classe précédents et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état: `focus:`, `hover:`. Par exemple: `focus:placeholder-transparent`.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-on-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-80), var(--sf-neutral-90--alfa-48))` |
| `--sf-primary` | `light-dark(var(--sf-primary-40), var(--sf-primary-80))` |
| `--sf-on-primary` | `light-dark(var(--sf-white), var(--sf-primary-20))` |
| `--sf-on-primary-container` | `light-dark(var(--sf-primary-10), var(--sf-primary-90))` |
| `--sf-on-primary-container-graphic` | `light-dark(var(--sf-primary-50), var(--sf-primary-70))` |
| `--sf-secondary` | `light-dark(var(--sf-secondary-40), var(--sf-secondary-80))` |
| `--sf-on-secondary` | `light-dark(var(--sf-white), var(--sf-secondary-20))` |
| `--sf-on-secondary-container` | `light-dark(var(--sf-secondary-10), var(--sf-secondary-90))` |
| `--sf-on-secondary-container-graphic` | `light-dark(var(--sf-secondary-50), var(--sf-secondary-70))` |
| `--sf-tertiary` | `light-dark(var(--sf-tertiary-40), var(--sf-tertiary-80))` |
| `--sf-on-tertiary` | `light-dark(var(--sf-white), var(--sf-tertiary-20))` |
| `--sf-on-tertiary-container` | `light-dark(var(--sf-tertiary-10), var(--sf-tertiary-90))` |
| `--sf-on-tertiary-container-graphic` | `light-dark(var(--sf-tertiary-50), var(--sf-tertiary-70))` |
| `--sf-error` | `light-dark(var(--sf-error-40), var(--sf-error-80))` |
| `--sf-on-error` | `light-dark(var(--sf-white), var(--sf-error-20))` |
| `--sf-on-error-container` | `light-dark(var(--sf-error-10), var(--sf-error-90))` |
| `--sf-on-error-container-graphic` | `light-dark(var(--sf-error-50), var(--sf-error-70))` |
| `--sf-warning` | `light-dark(var(--sf-warning-40), var(--sf-warning-80))` |
| `--sf-on-warning` | `light-dark(var(--sf-white), var(--sf-warning-20))` |
| `--sf-on-warning-container` | `light-dark(var(--sf-warning-10), var(--sf-warning-90))` |
| `--sf-on-warning-container-graphic` | `light-dark(var(--sf-warning-50), var(--sf-warning-70))` |
| `--sf-success` | `light-dark(var(--sf-success-40), var(--sf-success-80))` |
| `--sf-on-success` | `light-dark(var(--sf-white), var(--sf-success-20))` |
| `--sf-on-success-container` | `light-dark(var(--sf-success-10), var(--sf-success-90))` |
| `--sf-on-success-container-graphic` | `light-dark(var(--sf-success-50), var(--sf-success-70))` |
| `--sf-info` | `light-dark(var(--sf-info-40), var(--sf-info-80))` |
| `--sf-on-info` | `light-dark(var(--sf-white), var(--sf-info-20))` |
| `--sf-on-info-container` | `light-dark(var(--sf-info-10), var(--sf-info-90))` |
| `--sf-on-info-container-graphic` | `light-dark(var(--sf-info-50), var(--sf-info-70))` |

## Utilisation

Le texte du texte indicatif de place est un contenu secondaire. Utilisez `placeholder-on-surface-variant` sur une surface standard. Choisissez le rôle correspondant `placeholder-on-*` pour un champ ou conteneur rempli, comme `placeholder-on-primary` sur `bg-primary` ou `placeholder-on-error-container` sur `bg-error-container`.

```html
<input class="bg-surface-area color-on-surface placeholder-on-surface-variant focus:placeholder-transparent"
       placeholder="Nom complet">
```

`focus:placeholder-transparent` masque le marqueur de place lorsque le champ reçoit la focus. Pour définir l'opacité séparément, voir [Opacité du texte indicatif](/fr/utilities/forms/placeholder-opacity/).

## Limites

- Un marqueur de place disparaît à mesure que l'utilisateur tape et les lecteurs d'écran peuvent le sauter. Donnez au champ une étiquette avec `label` ou `aria-label`.
- Le texte du texte indicatif lumineux sur un champ lumineux peut tomber en dessous d'un rapport de contraste de 4.5:1. Vérifiez les deux thèmes.
- Cette famille n'a pas de préfixe de point de rupture.

## Voir aussi

- [Opacité du texte indicatif](/fr/utilities/forms/placeholder-opacity/)
- [Couleur du texte](/fr/utilities/text-formatting/text-color/)
- [Champs d'entrée](/fr/components/forms/inputs/)
