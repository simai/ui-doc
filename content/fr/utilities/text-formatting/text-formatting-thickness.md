---
title: "Épaisseur des traits de décoration"
description: "Définit l'épaisseur des lignes de décoration de texte et de sourcils."
---

# Épaisseur des traits de décoration

Les classes numériques `decoration-*` définissent l'épaisseur de la ligne. Utilisez-les pour une ligne plus lourde sur un élément de menu actif ou un terme surligné, ou pour une ligne plus mince.

## Exemple

Comparer les épaisseurs de soulège. L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/text-formatting/text-formatting-thickness" label="Échelle d'épaisseur"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `decoration-auto` | `text-decoration-thickness: auto` | — |
| `decoration-font` | `text-decoration-thickness: from-font` | — |
| `decoration-0` | `text-decoration-thickness: var(--sf-a0)` | — |
| `decoration-1` | `text-decoration-thickness: var(--sf-line--border)` | — |
| `decoration-2` | `text-decoration-thickness: var(--sf-line--indicator)` | — |
| `decoration-3` | `text-decoration-thickness: var(--sf-a3)` | — |
| `decoration-4` | `text-decoration-thickness: var(--sf-a4)` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Utilisation

Appliquer la classe à un lien ou à un élément avec un `underline` existant, `overline`, ou `line-through`. `decoration-auto` permet au navigateur de choisir l'épaisseur. `decoration-font` utilise la valeur de la police.

```html
<a class="underline decoration-2 decoration-primary decoration-offset-2" href="/en/">Section active</a>
```

## Limites

- `decoration-0` fixe une épaisseur zéro. Utilisez `decoration-none` pour supprimer entièrement la ligne.
- L'échelle utilise des unités `rem` et ne croît pas avec la taille de la police de l'élément.

## Voir aussi

- [Traits de décoration du texte](/fr/utilities/text-formatting/text-decoration/)
- [Style des traits de décoration](/fr/utilities/text-formatting/text-decoration-style/)
- [Décalage du soulignement](/fr/utilities/text-formatting/text-decoration-offset/)
