---
title: "Mise en forme du texte"
description: "Affiche le texte en majuscules, minuscules ou avec la première lettre de chaque mot majuscule."
---

# Mise en forme du texte

Ces classes changent le cas affiché tout en préservant le texte dans le balisage. Utilisez-les pour les étiquettes, les boutons et les titres de section qui appellent les majuscules.

## Exemple

L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/text-formatting/text-formatting-text" label="majuscule, minuscule, majuscule, majuscule, normale"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `lowercase` | `text-transform: lowercase` | — |
| `uppercase` | `text-transform: uppercase` | — |
| `capitalize` | `text-transform: capitalize` | — |
| `normalcase` | `text-transform: none` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Écrivez le texte dans le cas habituel dans le balisage et appliquez en majuscules avec une classe. Cela préserve le texte pour la copie et les lecteurs d'écran. `normalcase` annule une transformation appliquée par une classe ou héritée d'un parent.

```html
<p class="uppercase tracking-wide text-1/2">Chapitre</p>
<h2 class="uppercase">Titre <span class="normalcase">iOS</span></h2>
```

Les lettres en majuscules semblent plus denses. Utilisez `tracking-wide` pour ajouter l'espacement des lettres aux étiquettes courtes.

## Limites

- `capitalize` en majuscules la première lettre de chaque mot, y compris les prépositions et laisse les autres lettres comme écrites.
- Définissez `lang` sur le document ou bloc afin que le navigateur puisse appliquer des règles de cas spécifiques à la langue.
- Les longs passages en majuscules sont plus difficiles à lire. Réservez les majuscules aux libellés et aux titres courts.

## Voir aussi

- [Espacement des lettres](/fr/utilities/typography/letter-spacing/)
- [Petites capitales](/fr/utilities/typography/font-variant/)
