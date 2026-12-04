---
title: "Dégagement des flottants"
description: "Décalez un bloc sous les éléments flottants qui le précèdent du côté choisi."
---

# Dégagement des flottants

Classes `clear-*` ensemble `clear`. Le bloc commence en dessous des flottants précédents sur le côté sélectionné. Utilisez-les pour démarrer un bloc sur une nouvelle ligne après une image ou un inset [flotté](/fr/utilities/layout/float/).

## Exemple

Chaque échantillon place deux flottants avant le bloc : un court au début et un haut à la fin de la ligne. L'étiquette au-dessus de l'échantillon nomme la classe bloc.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end et clear-both"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:clear-inline-start`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez un côté

- `clear-inline-start` démarre le bloc ci-dessous avec `float-inline-start`.
- `clear-inline-end` démarre le bloc ci-dessous avec `float-inline-end`.
- `clear-both` démarre le bloc sous tous les flottants.
- `clear-none` permet au bloc de se tenir à côté des flottants. Utilisez-le pour surpasser la compensation définie par une autre classe ou à une largeur de viewport plus étroite.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="Photographie">
<p>Le texte enveloppe l'image.</p>
<h2 class="clear-both">La section suivante commence sous l'image</h2>
```

### Effacer les largeurs de viewport sélectionnées

Un préfixe de fenêtre s'applique à la largeur spécifiée et au-dessus:

```html
<div class="clear-both md:clear-none"></div>
```

### Conteneur avec des flottants

Pour contenir des enfants flottés, ajoutez [`flow-root`](/fr/utilities/layout/display/) à leur contenant au lieu d'ajouter un bloc `clear-both` vide à la fin.

## Limites

- `clear-inline-start` définit `clear: left` et `clear-inline-end` définit `clear: right` indépendamment de la direction du texte. Dans un document de droite à gauche ( `dir="rtl"` ), ces côtés ne correspondent pas à [`float-inline-start`](/fr/utilities/layout/float/) et `float-inline-end`. Utilisez `clear-both`.
- `clear` n'a aucun effet sur les enfants de fléchissement direct ou de grille car les flottants ne participent pas à ces mises en page.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Éléments flottants](/fr/utilities/layout/float/)
- [Affichage](/fr/utilities/layout/display/)
