---
title: "Petites capitales"
description: "Affiche les minuscules comme des majuscules."
---

# Petites capitales

`small-caps` affiche les lettres minuscules comme majuscules sur la hauteur d'une lettre minuscule. Utilisez-le pour les abréviations dans le texte, les légendes ou les titres de la typographie de livre. `small-caps-none` supprime les petites capuchons.

## Exemple

`small-caps-none` restaure les lettres minuscules régulières dans le texte défini dans de petites capuchons.

:::example {id="utilities/typography/font-variant" label="small-caps et small-caps-none"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `small-caps` | `font-feature-settings: "smcp"; font-variant-caps: small-caps` | — |
| `small-caps-none` | `font-feature-settings: normal; font-variant-caps: normal` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

```html
<p>Le document a été approuvé par le <span class="small-caps">- Le système de gestion des risques</span> et le ministère des finances.</p>
```

Si la police manque de petites capuchons, le navigateur étalonne les lettres en majuscules. Celles-ci peuvent sembler plus minces que le texte environnant.

## Limites

- `small-caps-none` désactive également le kerning ( `font-feature-settings: "kern" off` ). Les paires de lettres ne reçoivent aucun ajustement d'espacement.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Mise en forme du texte](/fr/utilities/text-formatting/text-formatting-text/)
- [Variantes numériques](/fr/utilities/typography/font-variant-numeric/)
