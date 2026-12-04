---
title: "Style du séparateur"
description: "Définir le style de ligne entre les enfants adjacents dans un conteneur à solide, tireé, pointillé, ou double."
---

# Style du séparateur

Appliquez `divider-{style}` sur un conteneur pour dessiner les lignes dessinées par les classes [largeur du séparateur](/fr/utilities/divider/divider-width/). Utilisez-les pour les lignes en pointillés, ou doubles entre les éléments. Utilisez `divider-none` pour supprimer les lignes.

## Exemple

Chaque liste utilise `divider-y-3 divider-outline` et montre sa classe de style en dessous.

:::example {id="utilities/divider/divider-style" label="Styles de division"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

| Classe | Ligne |
| :--- | :--- |
| `divider-solid` | Solide, la valeur par défaut |
| `divider-dashed` | Déchirée |
| `divider-dotted` | Pointillé |
| `divider-double` | Double ligne, visible depuis `divider-y-3` |
| `divider-none`, `divider-hidden` | Pas de lignes |

Utilisez `divider-none` pour supprimer des lignes, par exemple d'une liste nichée qui a reçu des classes de difenêtres d'un modèle partagé :

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

Chaque classe a également un alias `divide-`. Utilisez `divider-` dans le balisage.

## Limites

- `divider-hidden` utilise `!important` et remplace tout autre style de difenêtre.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Largeur du séparateur](/fr/utilities/divider/divider-width/)
- [Couleur du séparateur](/fr/utilities/divider/divider-color/)
- [Style de bordure](/fr/utilities/border/border-style/)
