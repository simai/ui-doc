---
title: "Coupure des mots"
description: "Autorisez ou empêchez les coupures à l’intérieur des mots et des liens trop longs pour tenir sur une ligne."
---

# Coupure des mots

Ces classes déterminent si un mot peut être coupé pour tenir dans la largeur du bloc. Utilisez-les pour les liens, les adresses e-mail, les identifiants et les autres longues chaînes sans espaces dans une colonne étroite.

## Exemple

Chaque bloc a la même largeur et contient le même texte avec un lien long.

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Effet |
|:---|:---|
| `text-break-word` | ne brise un mot que si le mot entier ne peut pas correspondre sur une ligne |
| `text-break-all` | casse tout mot à l'extrémité de la ligne pour remplir la ligne |
| `text-break-normal` | maintient les mots intacts, permettant que les mots longs débordent |

Les styles de base de cadre cassent déjà les mots qui débordent dans les paragraphes, listes, tables et citations de bloc. `text-break-normal` désactive ce comportement. `text-break-word` le permet sur d'autres éléments :

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## Limites

- `text-break-all` coupe même les mots courts, ce qui complique la lecture. Réservez cette classe au code et aux identifiants.
- Ces classes n’insèrent pas de trait d’union. Pour activer la césure selon la langue du texte, définissez la propriété `hyphens` et l’attribut `lang`.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Retour à la ligne](/fr/utilities/typography/text-wrap/)
- [Traitement des espaces](/fr/utilities/typography/white-space/)
