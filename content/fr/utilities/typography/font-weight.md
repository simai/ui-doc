---
title: "Graisse de la police"
description: "Définit le graisse de la police sur une échelle de 100 à 900 ou relative au parent."
---

# Graisse de la police

Utilisez `weight-1` par `weight-9` pour les poids de 100 à 900, `regular` et `bold` pour les poids normaux et gras et `lighter` et `bolder` pour les poids plus légers ou plus lourds que le parent. Utilisez ces classes pour les titres, l'accent et les étiquettes.

## Exemple

### Échelle

L'étiquette ci-dessus montre sa classe. La différence est visible si la police supporte ce poids.

:::example {id="utilities/typography/font-weight" label="weight-1 … weight-9"}
:::

### Graisses nommées et relatives

`bolder` et `lighter` changent le poids par rapport au parent.

:::example {id="utilities/typography/font-weight-relative" label="régulière, audacieuse, plus audacieuse, plus légère"}
:::

### Largeur d’écran et survol

Redimensionner la vue. À `md` et plus large, le premier exemple devient gras. Passez sur le deuxième exemple.

:::example {id="utilities/typography/font-weight-conditions" label="md: et plan:"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `weight-regular` | `font-weight: var(--sf-weight--regular)` | — |
| `weight-medium` | `font-weight: var(--sf-weight--medium)` | — |
| `weight-bold` | `font-weight: var(--sf-weight--bold)` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/). Les préfixes de largeur d'écran sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Le préfixe d'état est `hover:`. Exemple : `sm:weight-regular`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-weight--regular` | `400` |
| `--sf-weight--medium` | `500` |
| `--sf-weight--bold` | `700` |

## Utilisation

| Classe | Poids |
|:---|:---|
| `weight-3` | 300, léger, pour les grands nombres et les grandes rubriques |
| `weight-4`, `regular` | 400, régulier, pour le texte du corps |
| `weight-5` | 500, moyen, pour les étiquettes et boutons |
| `weight-6` | 600, semi-aurifères, pour les sous-positions |
| `weight-7`, `bold` | 700, gras, pour les rubriques et l'accent |

```html
<h2 class="weight-6">Sous-position</h2>
<p>Total : <span class="weight-7">RUB 12 400</span></p>
```

Utiliser le même poids pour chaque rôle dans l'interface. Le poids et la taille ensemble établissent la hiérarchie.

## Limites

- Les navigateurs affichent les poids supportés par la police. Une carte de poids intermédiaire non disponible à un poids disponible.
- `hover:` peut modifier la largeur du texte avec son poids et déplacer les éléments voisins.

## Voir aussi

- [Typographie](/fr/guide/size-and-type/typography/)
- [Taille du texte](/fr/utilities/typography/text-size/)
