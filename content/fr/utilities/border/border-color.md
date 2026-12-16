---
title: "Couleur de la bordure"
description: "Définissez un élément de couleur bordure avec un rôle thématique qui s'adapte aux thèmes clairs et sombres."
---

# Couleur de la bordure

Les classes `border-{color}` définissent `border-color` en utilisant des rôles de couleur de thème. Utilisez `border-outline-variant` pour les bordures de division subtiles, `border-outline` pour les bordures d'entrée et accent ou rôles de statut pour la sélection, les erreurs et le succès.

## Exemple

### Rôles

Chaque échantillon montre un rôle de couleur bordure, avec la classe en dessous. `border-4` définit la largeur.

:::example {id="utilities/border/border-color" label="Roles de couleur de bordure"}
:::

### Couleurs subtiles et de surface

`-container` et `-transparent-overlay` produisent des bordures pâles dans la couleur de leur rôle respectif. Les couleurs de surface reprennent le fond de la page et donnent une impression de découpe sur un fond coloré.

:::example {id="utilities/border/border-color-soft" label="-container, -transparent-overlay et couleurs de surface"}
:::

### États

Un préfixe applique la couleur uniquement dans l'état correspondant. Passez sur l'entrée, puis cliquez à l'intérieur. Appuyez sur le bouton et appuyez sur le bouton.

:::example {id="utilities/border/border-color-states" label="hover:, concentration: et actif:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `border-{value}` | `border-color: var(--sf-{value})` | `transparent`, `current`, `outline` |
| `border-outline-variant` | `border-color: var(--sf-outline-variant)` | — |
| `border-surface-{value}` | `border-color: var(--sf-surface-{value})` | `page`, `area`, `veil`, `inverse` |
| `border-{value}-container` | `border-color: var(--sf-{value}-container)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-{value}-container-strong` | `border-color: var(--sf-{value}-container-strong)` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info` |
| `border-on-surface` | `border-color: var(--sf-on-surface)` | — |
| `border-on-surface-variant` | `border-color: var(--sf-on-surface-variant)` | — |
| `border-{value}` | `border-color: var(--sf-{value}-outline)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Les autres classes énumérées dans l'entrée changelog `utility-c17-legacy-palette-classes` sont dépréciées et fonctionnent jusqu'en 2027-01-01. Pour un nouveau balisage, choisissez le rôle le plus proche en ton, comme `border-on-surface` ( [Comment mettre à jour un projet](/fr/guide/connection/updating/) ).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `active:`, `focus:`, `hover:`. Exemple : `active:border-transparent`.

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
| `--sf-hue-outline` | Définie par le thème |

## Utilisation

### Choisir un utilitaire

| Cas d'utilisation | Classe |
| :--- | :--- |
| Bordure ou difenêtre subtil de carte | `border-outline-variant` |
| Bordure d'entrée ou schéma d'entrée | `border-outline` |
| Élément ou centre sélectionné | `border-primary` |
| Erreur, avertissement, succès ou information | `border-error`, `border-warning`, `border-success`, `border-info` |
| Borde correspondant au texte | `border-current` |
| Découpe autour d'un avatar sur fond rempli | `border-surface-area`, `border-surface-page` |
| Bordure invisible qui réserve de l'espace | `border-transparent` |

Les classes de couleur ont besoin d'une bordure avec une largeur. Définissez-la avec une classe [largeur de la bordure](/fr/utilities/border/border-width/). La classe de base `border` ajoute une bordure `outline-variant` 1px. Une classe de couleur surpasse sa couleur.

```html
<div class="border border-primary radius-surface p-3">Plan sélectionné</div>
<input class="border-1 border-outline hover:border-on-surface-variant focus:border-primary">
```

### Une bordure qui préserve la disposition

Pour une bordure qui n'apparaît que dans un État donné, donner à l'élément une bordure transparente d'abord pour maintenir sa taille stable.

```html
<button class="border-2 border-transparent hover:border-primary">Plan</button>
```

## Limites

- Cette famille prend en charge les préfixes d'état `hover:`, `focus:` et `active:`. Il n'a pas de préfixes de largeur de fenêtre.
- La technologie d'aide ne peut déduire le statut d'une couleur de bordure. Associer un champ non valide au texte de son message d'erreur.

## Voir aussi

- [Épaisseur de bordure](/fr/utilities/border/border-width/)
- [Style de bordure](/fr/utilities/border/border-style/)
- [Rayon des angles](/fr/utilities/border/border-radius/)
- [Bordures](/fr/guide/size-and-type/borders-and-radii/#bordures)
