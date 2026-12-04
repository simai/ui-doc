---
title: "Couleur d’accentuation"
description: "Appliquez un rôle de couleur du thème à une case cochée, à un bouton radio sélectionné ou à la partie remplie de la piste d’un curseur."
---

# Couleur d’accentuation

`accent-*` classe défini `accent-color`, que les navigateurs utilisent pour les cases à cocher, boutons radio sélectionnés, pistes de curseur remplies et barres de progression. Utilisez-les pour correspondre les contrôles de formulaire natif à l'interface.

## Exemple

### Rôles de couleur

Chaque légende montre la classe sur la case à cocher et le bouton radio au-dessus. `accent-current` utilise la couleur textuelle de contrôle, donc l'exemple inclut également une classe de couleur textuelle.

:::example {id="utilities/forms/accent-color" label="Accent des couleurs par rôle"}
:::

### Au survol

Le préfixe `hover:` change la couleur pendant que le pointeur est sur le contrôle. Passez sur la case à cocher et le curseur.

:::example {id="utilities/forms/accent-color-states" label="hover:accent-*"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `accent-transparent` | `accent-color: var(--sf-transparent)` | — |
| `accent-current` | `accent-color: var(--sf-current)` | — |
| `accent-on-surface` | `accent-color: var(--sf-on-surface)` | — |
| `accent-primary` | `accent-color: var(--sf-primary)` | — |
| `accent-secondary` | `accent-color: var(--sf-secondary)` | — |
| `accent-tertiary` | `accent-color: var(--sf-tertiary)` | — |
| `accent-error` | `accent-color: var(--sf-error)` | — |
| `accent-warning` | `accent-color: var(--sf-warning)` | — |
| `accent-success` | `accent-color: var(--sf-success)` | — |
| `accent-info` | `accent-color: var(--sf-info)` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état: `hover:`. Par exemple: `hover:accent-transparent`.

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

Cette propriété est héritée. Une classe sur un contrôle affecte ce contrôle, tandis qu'une classe sur un emballage affecte toutes les cases à cocher et les boutons radio à l'intérieur. Le navigateur choisit une couleur de marque à cocher lisible pour l'accent.

```html
<label class="flex gap-2 items-center">
  <input type="checkbox" class="accent-primary" checked>
  Recevoir les notifications
</label>
```

Utilisez des rôles d'état pour des actions telles que l'acceptation de termes ( `accent-success` ) ou la confirmation d'une action dangereuse ( `accent-error` ). Utilisez `accent-primary` pour des sélections ordinaires. Les rôles s'adaptent au thème, donc une classe fonctionne dans des thèmes clairs et sombres.

## Limites

- `accent-color` s'applique aux commandes rendues par le navigateur: `checkbox`, `radio`, `range` et `progress`. Les commandes avec `appearance-none` et composants Framework avec balisage personnalisé ont besoin de leurs propres styles de couleur.
- Le navigateur détermine la forme de la marque, l'épaisseur du bord et la taille. La classe ne change que la couleur.
- `accent-transparent` rend le cocher transparent, masquant l'état vérifié. Fournissez une autre indication de sélection visible si vous l'utilisez.

## Voir aussi

- [Apparence native](/fr/utilities/forms/appearance/)
- [Couleur du curseur de saisie](/fr/utilities/forms/caret-color/)
- [Couleur du texte](/fr/utilities/text-formatting/text-color/)
- [Case de contrôle](/fr/components/forms/checkbox/)
