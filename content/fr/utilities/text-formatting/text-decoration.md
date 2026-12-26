---
title: "Traits de décoration du texte"
description: "Ajoute un soulignement, une surligneuse ou une grevethrough ou supprime la décoration du texte comme un lien."
---

# Traits de décoration du texte

Ces classes soulignent, surlignent ou frappent le texte, ou enlèvent la ligne. Utilisez-les pour supprimer un lien soulignent, le montrent uniquement sur le survol ou marquez une valeur dépassée.

## Exemple

### Types de lignes

L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### États

Un préfixe applique la ligne uniquement dans cet état. Passez sur le premier lien, concentrez le second avec Tab, puis appuyez sur et maintenez le troisième.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, concentration: et actif:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

[Conditions](/fr/guide/utilities/conditions/). Aucun préfixe de largeur d’écran. Les préfixes d’état disponibles sont `active:`, `focus:` et `hover:`, par exemple `active:underline`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

La classe définit le type de ligne. Ajoutez des classes séparées à un élément avec une ligne existante pour définir sa couleur, son style, son épaisseur et son décalage :

```html
<a class="decoration-none hover:underline" href="/en/">Documentation</a>
<p class="underline decoration-wavy decoration-error decoration-2">Mot mal écrit</p>
<span class="line-through color-on-surface-variant">₽1,990</span>
```

`decoration-none` supprime la ligne de l'élément. Pour supprimer une ligne dessinée par un ancêtre, retirez-la de cet ancêtre.

## Limites

- `underline`, `overline` et `line-through` chacun définissent la propriété entière `text-decoration-line`. La dernière dans la cascade gagne.
- Un accent aide les lecteurs à reconnaître un lien. Si vous le retirez d'un lien en ligne, gardez un signal visible, comme une couleur distincte et un soulignement sur le survol et le focus.

## Voir aussi

- [Couleur de la décoration du texte](/fr/utilities/text-formatting/text-decoration-color/)
- [Style des traits de décoration](/fr/utilities/text-formatting/text-decoration-style/)
- [Épaisseur des traits de décoration](/fr/utilities/text-formatting/text-formatting-thickness/)
- [Décalage du soulignement](/fr/utilities/text-formatting/text-decoration-offset/)
- [Liens](/fr/utilities/links/links-formatting/)
