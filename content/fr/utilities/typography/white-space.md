---
title: "Traitement des espaces"
description: "Déterminez si les espaces et les sauts de ligne du balisage sont conservés et si le texte peut revenir à la ligne."
---

# Traitement des espaces

Ces classes définissent `white-space` pour régler trois comportements : la fusion des espaces successifs, la conservation des sauts de ligne du balisage et le retour automatique à la ligne. Utilisez-les pour des adresses, des poèmes, des extraits de code ou des saisies utilisateur.

## Exemple

Chaque exemple contient le même texte avec des espaces supplémentaires, une rupture de ligne et une deuxième ligne indentée.

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Espaces | Plage de lignes | Enveloppes à adapter |
|:---|:---|:---|:---|
| `whitespace-normal` | effondrement | devenir des espaces | oui |
| `wrap-none` | effondrement | devenir des espaces | non |
| `pre` | conservé | conservé | non |
| `pre-line` | effondrement | conservé | oui |
| `pre-wrap` | conservé | conservé | oui |

Utilisez `pre-line` ou `pre-wrap` pour le texte entré par l'utilisateur tel qu'un commentaire ou une adresse pour préserver les ruptures de ligne :

```html
<p class="pre-line">{{ comment }}</p>
```

## Limites

- `wrap-none` et `pre` conservent le texte sur une ligne, de sorte qu'une longue ligne peut s'étendre au-delà du bloc. Ajoutez le défilement avec `overflow-auto` ou la troncation avec `truncate`.
- `pre` et `pre-wrap` conservent également l'indentation de tête dans le balisage. Commencez le texte au début de la ligne.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Retour à la ligne](/fr/utilities/typography/text-wrap/)
- [Coupure des mots](/fr/utilities/typography/word-break/)
- [Débordement de texte](/fr/utilities/typography/text-overflow/)
