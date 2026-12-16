---
title: "Dégradés"
description: "Six dégradés pour les éléments de page, y compris les lustres, teintes, bannières, couvertures, les scrèmes de légende et les bords évanouis."
---

# Dégradés

Utilisez des dégradés pour mettre en évidence les parties d'une page tout en gardant le texte lisible. Ajoutez une lueur derrière un héros, une teinte subtile sous un en-tête de section, une bannière de prix colorée, une couverture de marqueur de place, un scrim derrière une légende de photo, ou un bord éteint sur un long texte. Chaque traitement prend une classe `gradient-<type>`. Ses tons de palette et les étapes d'opacité s'adaptent aux thèmes clairs et sombres.

Pour les gradients avec des arrêts personnalisés, voir [Type de dégradé](/fr/utilities/background/background-gradient-type/) et [Points d’arrêt du dégradé](/fr/utilities/background/background-gradient-stops/).

## Exemple

### Six types

:::example {id="utilities/background/gradient" label="gradient-glow, -tint, -duo, -cover, -scrim, -fade"}
:::

### Couleur et direction

Définissez la couleur principale avec `gradient-color-<hue>`, la deuxième couleur avec `gradient-to-<hue>` et la direction avec `gradient-dir-<side>`. Les couleurs par défaut sont le thème des couleurs primaires et tertiaires.

:::example {id="utilities/background/gradient-colour" label="gradient-color-*, gradient-to-*, gradient-dir-*"}
:::

### Intensité

Les traitements translucides (`gradient-glow` et `gradient-tint` ) ont quatre niveaux d'opacité : 8, 12, 16 (le défaut) et 24. Utilisez 8 ou 12 derrière le texte.

:::example {id="utilities/background/gradient-strength" label="gradient-strength-*"}
:::

### Légende sur image

`gradient-scrim` assouplit progressivement le fond d'une photo pour garder une légende blanche lisible. `gradient-scrim-plate` fournit un fond solide et foncé pour une légende courte.

:::example {id="utilities/background/gradient-scrim" label="gradient-scrim et gradient-scrim-plate"}
:::

## Classes

| Classe | Comportement |
|:---|:---|
| `gradient-glow` | Deux taches de couleur douces et translucides dans les coins supérieurs pour les héros et les états vides |
| `gradient-glow-spot` | Avec `gradient-glow`, dessine un point rond (`--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` ) |
| `gradient-tint` | Teinte translucide qui commence à un bord et s'efface sur `--sf-gradient--tint-size` |
| `gradient-duo` | Dégradé opaco entre deux tons. Texte, icônes et boutons à l'intérieur utilisent automatiquement le blanc |
| `gradient-cover` | Dégradé à une seule teinte avec le texte dans un ton correspondant pour les housses de marque de place. Lumière dans le thème de lumière et sombre dans le thème sombre |
| `gradient-scrim` | Oscurise la zone derrière une légende blanche sur une image |
| `gradient-scrim-plate` | Avec `gradient-scrim`, dessine une plaque solide foncée à la place du gradient |
| `gradient-fade` | Masque qui évanouit un élément sur le bord de `--sf-gradient--fade-size` |
| `gradient-text` | Remplit le texte d'un dégradé |
| `gradient-color-<hue>` | Couleur principale: `primary`, `secondary`, `tertiary`, ou une palette de couleur ( `red` jusqu'à `gray` ). Équivalent à `sf-hue-<hue>` |
| `gradient-to-<hue>` | Couleur du deuxième gradient |
| `gradient-strength-8`, `-12`, `-16`, `-24` | Concentration des traitements translucides |
| `gradient-dir-t`, `-tr`, `-r`, `-br`, `-b`, `-bl`, `-l`, `-tl` | Direction du gradient |

## Variables

| Variable | Contrôles |
|:---|:---|
| `--sf-gradient--angle` | Angle de gradient. Les classes `gradient-dir-*` changent cette valeur |
| `--sf-gradient--strength` | Résistance des traitements translucides, par défaut 16 |
| `--sf-gradient--tint-size` | Distance sur laquelle `gradient-tint` s'efface |
| `--sf-gradient--fade-size` | Largeur du bord de la défausse pour `gradient-fade` |
| `--sf-gradient--scrim-ramp` | Hauteur de la transition progressive dans `gradient-scrim` |
| `--sf-gradient--spot-x`, `--sf-gradient--spot-y`, `--sf-gradient--spot-size` | Position et taille du dispositif transdermique `gradient-glow-spot` |

## Utilisation

| Cas d'utilisation | Classe |
|:---|:---|
| Héros ou état vide | `gradient-glow` |
| En-tête ou carte de paramètres de section | `gradient-tint` |
| Bandeau coloré pour une offre ou un appel à l’action | `gradient-duo` |
| Couverture sans photo ou porte-place au moins 64 px de large | `gradient-cover` |
| Légende sur photo | `gradient-scrim` |
| Suggestion que le texte tronqué continue | `gradient-fade` |

```html
<section class="gradient-glow bg-surface-page p-6">…</section>
<div class="gradient-duo gradient-color-teal radius-2 p-4">…</div>
```

## Limites

- Un dégradé définit `background-image`, remplaçant toute image de fond sur le même élément. Mettez la photo dans un élément séparé sous `gradient-scrim`.
- Les traitements translucides dessinent sur le fond de l'élément. Donnez-lui un fond solide comme `bg-surface-page` ou `bg-surface-container`.
- Gardez les avatars plats. Utilisez `gradient-cover` pour les marqueurs de place 64 px ou plus.

## Voir aussi

- [Type de dégradé](/fr/utilities/background/background-gradient-type/)
- [Points d’arrêt du dégradé](/fr/utilities/background/background-gradient-stops/)
- [Couleur de fond](/fr/utilities/background/background-color/)
