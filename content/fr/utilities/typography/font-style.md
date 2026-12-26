---
title: "Style de police de caractères"
description: "Italicise le texte ou supprime l'italics, par exemple à partir d'un élément em."
---

# Style de police de caractères

`italic` italise le texte. `italic-none` restaure le texte droit. Utilisez ces classes lorsque les italiques sont purement visuels.

## Exemple

`italic-none` supprime les italiques que le navigateur applique à `em`.

:::example {id="utilities/typography/font-style" label="italic et italic-none"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `italic` | `font-style: italic` | — |
| `italic-none` | `font-style: normal` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Utilisez `<em>` pour l'accent sémantique. Les navigateurs l'affichent en italique et la technologie d'assistance peut reconnaître l'accent.

```html
<p class="italic color-on-surface-variant">Légende illustration</p>
<em class="italic-none weight-bold">L'accent est plus audacieux que l'italique</em>
```

## Limites

- Si la police manque de visage italique, le navigateur en synthétise une en inclinant le visage droit.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Graisse de la police](/fr/utilities/typography/font-weight/)
- [Famille de polices](/fr/utilities/typography/font-family/)
