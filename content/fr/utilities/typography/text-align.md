---
title: "Alignement du texte"
description: "Aligne le texte au début, au centre ou à la fin d'une ligne, ou le justifie."
---

# Alignement du texte

Ces classes alignent les lignes de texte dans un bloc. `text-start` et `text-end` suivent la direction d'écriture. Dans un document de droite à gauche, la ligne commence à droite. Utilisez ces classes pour l'alignement de direction.

## Exemple

### Valeurs

L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### Direction d'écriture

Comparez la même classe dans les blocs de gauche à droite et de droite à gauche.

:::example {id="utilities/typography/text-align-direction" label="text-start et text-end avec dir=ltr et dir=rtl"}
:::

### Largeur de l'écran

Redimensionner la vue. À `md` et plus large, le texte s'aligne sur le début de la ligne.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

[Conditions](/fr/guide/utilities/conditions/). Les préfixes de largeur d'écran sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état ne sont pas disponibles. Exemple : `sm:text-start`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

L'alignement affecte le contenu en ligne dans le bloc, y compris le texte, les liens, les icônes et les blocs en ligne. Pour positionner le bloc lui-même, utilisez la mise en page ou les marges flexibles.

```html
<td class="text-end num-tabular">1,204.50</td>
<p class="text-center md:text-start">Légende sous la carte</p>
```

Les chiffres finaux dans les tables et utiliser `num-tabular` donc les chiffres se lignent par valeur de place.

## Limites

- `text-justify` étend les espaces entre les mots. Cela peut laisser des espaces visibles dans des colonnes étroites et lorsque les mots ne peuvent pas rompre ( `hyphens` ).
- Les passages longs de texte centré sont difficiles à lire. Réservez `text-center` pour les titres et les étiquettes courtes.

## Voir aussi

- [Direction d'écriture](/fr/guide/size-and-type/directions/)
- [Variantes numériques](/fr/utilities/typography/font-variant-numeric/)
