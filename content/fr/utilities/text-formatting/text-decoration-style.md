---
title: "Style des traits de décoration"
description: "Choisissez un trait de décoration continu, double, pointillé, en tirets ou ondulé."
---

# Style des traits de décoration

Ces classes définissent le motif d'une ligne de décoration de texte. Utilisez un soulest ondulé pour une erreur ou un tiret pour un terme avec un bout d'outil.

## Exemple

Comparer les styles de soulignement. L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/text-formatting/text-decoration-style" label="Styles de lignes"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `decoration-solid` | `text-decoration-style: solid` | — |
| `decoration-double` | `text-decoration-style: double` | — |
| `decoration-dotted` | `text-decoration-style: dotted` | — |
| `decoration-dashed` | `text-decoration-style: dashed` | — |
| `decoration-wavy` | `text-decoration-style: wavy` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Appliquer le style à un lien ou à un élément avec un `underline` existant, `overline` ou `line-through`. Les lignes sont solides par défaut. Utilisez `decoration-solid` pour restaurer ce style.

```html
<abbr class="underline decoration-dotted" title="Feuilles de style en cascade">CSS</abbr>
<span class="underline decoration-wavy decoration-error">type</span>
```

## Limites

- Les lignes fines pointillées et tireées sont difficiles à voir. Utilisez `decoration-2` ou plus épaisses.
- Donnez un autre signal à côté du motif de la ligne pour transmettre la signification.

## Voir aussi

- [Traits de décoration du texte](/fr/utilities/text-formatting/text-decoration/)
- [Épaisseur des traits de décoration](/fr/utilities/text-formatting/text-formatting-thickness/)
- [Couleur de la décoration du texte](/fr/utilities/text-formatting/text-decoration-color/)
