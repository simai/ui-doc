---
title: "Couleur du texte"
description: "Définit la couleur du texte en utilisant un rôle thématique qui s'adapte aux thèmes clairs et sombres."
---

# Couleur du texte

Les classes `color-*` définissent les couleurs du texte par le biais des rôles thématiques. Utilisez `color-on-surface` pour le texte sur une surface, accent et rôles d'état tels que `color-primary` et `color-error` pour l'accent et la correspondante on-colore pour le texte sur un remplissage. Les rôles s'adaptent aux thèmes clairs et sombres. Pour les nuances individuelles en dehors des rôles, utilisez le [palette statique](/fr/guide/colour/palettes/#palette-statique).

## Exemple

### Texte sur une surface

Comparez trois niveaux de texte sur une surface régulière, le texte sur une surface inverse et deux couleurs fixes. Changez le thème du site pour voir les couleurs de rôle changer tandis que les couleurs `-fixed` restent les mêmes.

:::example {id="utilities/text-formatting/text-color" label="Rôles textuels sur une surface"}
:::

### Accent et statut

Rôles d'accent et de statut sur une surface régulière.

:::example {id="utilities/text-formatting/text-color-accent" label="Rôles d'aptitude et de statut"}
:::

### Texte sur un remplissage

Le rôle `color-on-*` fournit une couleur de texte lisible sur son remplissage `bg-*` correspondant.

:::example {id="utilities/text-formatting/text-color-on-fill" label="color-on-* sur un fond coloré"}
:::

### Texte et icônes sur un conteneur

Sur un arrière-plan `bg-*-container`, utilisez `color-on-*-container` pour le texte et `color-on-*-container-graphic` pour les icônes.

:::example {id="utilities/text-formatting/text-color-on-container" label="color-on-*-container et -graphic"}
:::

### États

Un préfixe applique la couleur uniquement dans cet état. Passez sur le premier exemple, concentrez le second avec Tab ou un clic, puis appuyez sur le troisième.

:::example {id="utilities/text-formatting/text-color-states" label="hover:, concentration: et actif:"}
:::

### Valeurs particulières

`color-inherit` et `color-current` prennent la couleur mère lorsque l'élément a une couleur propre, comme le fait un bouton. `color-transparent` rend le texte invisible.

:::example {id="utilities/text-formatting/text-color-keywords" label="color-inherit, color-current, color-transparent"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `color-{value}` | `color: var(--sf-{value})` | `transparent`, `current`, `inherit`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}` | `color: var(--sf-on-{value})` | `surface`, `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-surface-{value}` | `color: var(--sf-on-surface-{value})` | `fixed`, `variant`, `inverse`, `disabled` |
| `color-on-surface-inverse-fixed` | `color: var(--sf-on-surface-inverse-fixed)` | — |
| `color-on-{value}-container` | `color: var(--sf-on-{value}-container)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |
| `color-on-{value}-container-graphic` | `color: var(--sf-on-{value}-container-graphic)` | `primary`, `secondary`, `tertiary`, `error`, `warning`, `success`, `info`, `hue` |

Pour les noms de classe précédents et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

D'autres classes énumérées dans l'entrée changelog `utility-c17-legacy-palette-classes` sont dépréciées et restent disponibles jusqu'en 2027-01-01. Dans le nouveau balisage, utilisez le rôle le plus proche en ton, comme `color-on-surface`. Voir [Mise à jour d'un projet](/fr/guide/connection/updating/).

[Conditions](/fr/guide/utilities/conditions/). Aucun préfixe de largeur d’écran. Les préfixes d’état disponibles sont `active:`, `focus:` et `hover:`, par exemple `active:color-transparent`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-transparent` | `rgba(255,255,255,0)` |
| `--sf-on-surface` | `light-dark(var(--sf-neutral-10), var(--sf-neutral-90))` |
| `--sf-on-surface-fixed` | `var(--sf-neutral-10)` |
| `--sf-on-surface-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-on-surface-inverse` | `light-dark(var(--sf-neutral-90), var(--sf-neutral-10))` |
| `--sf-on-surface-inverse-fixed` | `var(--sf-neutral-90)` |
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
| `--sf-current` | `currentColor` |
| `--sf-inherit` | `inherit` |
| `--sf-surface-disabled` | `light-dark(var(--sf-neutral-50--alfa-8), var(--sf-neutral-90--alfa-8))` |
| `--sf-hue` | défini par le thème |
| `--sf-on-hue` | défini par le thème |
| `--sf-on-hue-container` | défini par le thème |
| `--sf-on-hue-container-graphic` | défini par le thème |

## Utilisation

### Texte sur une surface

Le texte du corps sur une surface comporte trois niveaux:

| Classe | Objet |
|:---|:---|
| `color-on-surface` | texte du corps |
| `color-on-surface-variant` | texte d'appui, tels que des explications, des légendes et des métadonnées |
| `color-on-surface-inverse` | texte sur une surface inverse ( `bg-surface-inverse` ) |

```html
<article class="bg-surface-page">
  <h2 class="color-on-surface">En-tête et texte du corps</h2>
  <p class="color-on-surface-variant">Description ou métadonnées à l'appui</p>
</article>
```

`color-on-surface-fixed` et `color-on-surface-inverse-fixed` restent les mêmes lorsque le thème change. Utilisez-les sur un fond qui reste également les mêmes, comme une photo.

### Couleurs d’accent et d’état

`color-primary`, `color-secondary` et `color-tertiary` appliquent des rôles d'accent. `color-success`, `color-warning` et `color-error` appliquent des rôles d'état. `color-on-surface-disabled` colorie le texte dans un élément désactivé. Utilisez `color-info` pour les messages d'information.

Associez chaque rôle de texte à son fond : `color-on-primary` sur `bg-primary` et `color-on-primary-container` sur `bg-primary-container`. Cette règle fonctionne aussi si un enfant porte `color-on-primary`. Sur un fond soutenu `bg-<role>`, il prend la couleur de premier plan adaptée à ce fond. Un `code` en ligne dans un badge coloré déduit automatiquement du badge ses couleurs de texte et de fond. Sur un conteneur, utilisez la variante `-graphic` pour les icônes et les graphiques, et la variante simple pour le texte.

```html
<div class="bg-error-container p-2">
  <i class="sf-icon color-on-error-container-graphic" aria-hidden="true">erreur</i>
  <span class="color-on-error-container">Impossible d'enregistrer</span>
</div>
```

### États

`hover:`, `focus:`, et `active:` modifier la couleur sur le survol, le focus et la pression. `focus:` s'applique chaque fois que l'élément a le focus, y compris après un clic.

```html
<a class="color-on-surface hover:color-primary" href="/en/">Documentation</a>
```

## Limites

- `color-secondary` est un rôle d'accent. Utilisez `color-on-surface-variant` pour soutenir le texte.
- `--sf-surface-disabled` est une couleur de remplissage presque transparente pour un élément désactivé. Le texte utilisant ce dernier est illisible. La couleur de texte désactivée est `color-on-surface-disabled`.
- Il n'y a pas de classe intégrée pour `--sf-on-surface-muted`. Il est plus faible que `--sf-on-surface-variant`. Pour utiliser ce niveau, définir une classe de projet et vérifier son contraste dans les deux thèmes :

  ```css
  .color-on-surface-muted {
    color: var(--sf-on-surface-muted);
  }
  ```

- Cette famille n'a pas de préfixes de largeur d'écran. La couleur du texte reste la même sur les largeurs.
- Paire de couleur avec du texte ou une icône pour transmettre les erreurs et le succès.

## Voir aussi

- [Rôles de couleur](/fr/guide/colour/colour-roles/)
- [Couleurs et thèmes](/fr/guide/colour/palettes/)
- [Couleur de fond](/fr/utilities/background/background-color/)
