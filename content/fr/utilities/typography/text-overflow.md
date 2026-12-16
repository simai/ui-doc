---
title: "Débordement de texte"
description: "Clips texte qui ne correspond pas sur une ligne à l'extrémité du bloc ou ajoute une ellipse."
---

# Débordement de texte

Ces classes contrôlent la fin d'une ligne lorsque son texte déborde. Utilisez `truncate` pour afficher une ellipse pour les noms, adresses et noms de fichiers à une seule ligne.

## Exemple

`truncate` applique les trois réglages en même temps. `t-ellipsis` et `t-clip` nécessitent à la fois `overflow-hidden` et `wrap-none` pour empêcher l'emballage.

:::example {id="utilities/typography/text-overflow" label="truncate, t-ellipsis, t-clip"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `truncate` | `overflow: hidden; white-space: nowrap; text-overflow: ellipsis` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

`truncate` empêche l'emballage, cache le débordement et ajoute une ellipse :

```html
<p class="truncate">Très long rapport fichiername.xlsx</p>
```

`t-ellipsis` et `t-clip` ne définissent que `text-overflow`. Utilisez-les lorsque d'autres classes ou styles de composants contrôlent déjà le débordement et l'emballage.

Un élément flexible ne peut normalement pas devenir plus étroit que son contenu, ce qui empêche la troncature. Appliquez-lui `min-w-0` :

```html
<div class="flex gap-2">
  <span class="sf-icon" aria-hidden="true">description</span>
  <span class="truncate min-w-0">Très long rapport fichiername.xlsx</span>
</div>
```

## Limites

- L'ellipsie n'apparaît qu'à la fin d'une seule ligne. Utilisez `line-clamp-*` pour plusieurs lignes.
- Le texte masqué reste présent dans le balisage. Si les lecteurs ont besoin de la valeur complète, affichez-la dans une infobulle ou sur une page distincte.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Limitation du nombre de lignes](/fr/utilities/typography/line-clamp/)
- [Traitement des espaces](/fr/utilities/typography/white-space/)
- [Débordement](/fr/utilities/layout/overflow/)
