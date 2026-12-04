---
title: "Style de bordure"
description: "Définissez une bordure solide, pointillée, ou double sur l'ensemble de l'élément, un axe ou un côté."
---

# Style de bordure

Les classes `border-{style}` définissent `border-style` sur les quatre côtés, sur un axe ou sur un seul côté. Le trait peut être continu, en tirets, en pointillés, double ou en creux. Une bordure distinctive permet de repérer une zone de dépôt, un brouillon ou un point d’insertion.

## Exemple

### Styles

Chaque échantillon liste sa classe de style en dessous. Les classes `border-4` et `border-outline` définissent la largeur et la couleur.

:::example {id="utilities/border/border-style" label="Styles de lignes"}
:::

### Côtés et axes

Une classe latérale change le style d'un côté. Les autres côtés restent solides.

:::example {id="utilities/border/border-style-sides" label="Styles latéraux et axes"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `border-{value}` | `border-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-start-{value}` | `border-inline-start-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-inline-end-{value}` | `border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-top-{value}` | `border-top-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-bottom-{value}` | `border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-x-{value}` | `border-inline-start-style: {value}; border-inline-end-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |
| `border-y-{value}` | `border-top-style: {value}; border-bottom-style: {value}` | `dotted`, `dashed`, `solid`, `double`, `hidden`, `inset`, `none` |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

### Choisir un utilitaire

| Classe | Ligne |
| :--- | :--- |
| `border-solid` | Solid, la valeur par défaut pour tous les éléments |
| `border-dashed` | Déchirée |
| `border-dotted` | Pointillé |
| `border-double` | Double ligne, visible depuis `border-3` |
| `border-inset` | Bordure d'enfouissement avec dessus et côté gauche plus foncés |
| `border-hidden`, `border-none` | Pas de bordure |

Le noyau définit `border-style: solid` sur tous les éléments, donc une classe de largeur dessine une bordure solide. Utilisez une classe de style pour une ligne différente ou pour restaurer une ligne solide après avoir appliqué un autre style.

```html
<div class="border-2 border-dashed border-outline radius-surface p-4">
  Déposer les fichiers ici
</div>
```

### Côtés

| Modèle | Parties touchées |
| :--- | :--- |
| `border-top-{style}`, `border-bottom-{style}` | La partie supérieure ou inférieure |
| `border-inline-start-{style}`, `border-inline-end-{style}` | Latitude au début ou à la fin de la ligne |
| `border-x-{style}` | Les deux côtés de l’axe horizontal |
| `border-y-{style}` | Les faces supérieure et inférieure |

## Limites

- Les côtés horizontaux utilisent des noms logiques. Dans l'écriture de droite à gauche, les côtés de commutation `inline-start` et `inline-end`.
- La différence entre `border-hidden` et `border-none` apparaît dans les tables avec des bordures écrasées : `hidden` supprime également la bordure de la cellule adjacente.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Épaisseur de bordure](/fr/utilities/border/border-width/)
- [Couleur de la bordure](/fr/utilities/border/border-color/)
- [Style du séparateur](/fr/utilities/divider/divider-style/)
