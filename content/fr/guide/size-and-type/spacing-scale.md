---
title: "Tableau des espacements"
description: "Retrouvez les valeurs mobiles et de bureau de chaque variable --sf-space-*, en unités de l’échelle primitive et en pixels."
---

# Tableau des espacements

L’échelle d’espacement s’adapte à la largeur disponible : un même niveau peut être plus petit sur un écran étroit que sur un écran large. Chaque valeur est issue de l’[échelle primitive des dimensions](/fr/guide/size-and-type/scales/#unité-de-base-et-échelle-primitive).

Sur ordinateur, le niveau `1` correspond au corps de texte par défaut : 16 px. Sur mobile, l’espacement de ce niveau vaut 12 px pour un corps de texte de 14 px. Les niveaux inférieurs s’écrivent sous forme de fractions, les niveaux supérieurs en nombres entiers.

## Quand l'utiliser

Consultez ce tableau pour connaître la distance correspondant à un niveau ou retrouver le niveau qui correspond à une mesure de la maquette.

## Exemple

`--sf-space-1` vaut 12 pixels sur un écran étroit et 16 sur un écran large. Ces deux valeurs correspondent aux niveaux `b2` et `b6` de la même échelle primitive.

```css
.card {
    padding: var(--sf-space-1);
}
```

## Valeurs

Les valeurs en pixels supposent que `1rem = 16px`. Le changement de colonne intervient au seuil `lg` (60rem).

| Étape | En dessous de `lg` | | À partir de `lg` | |
| :--- | :--- | ---: | :--- | ---: |
| `--sf-space-0` | `0` | 0px | `0` | 0px |
| `--sf-space-1/4` | `var(--sf-a4)` | 4px | `var(--sf-a4)` | 4px |
| `--sf-space-1/3` | `var(--sf-a8)` | 8px | `var(--sf-a8)` | 8px |
| `--sf-space-1/2` | `var(--sf-a8)` | 8px | `var(--sf-b2)` | 12px |
| `--sf-space-1` | `var(--sf-b2)` | 12px | `var(--sf-b6)` | 16px |
| `--sf-space-2` | `var(--sf-b6)` | 16px | `var(--sf-c0)` | 20px |
| `--sf-space-3` | `var(--sf-b6)` | 16px | `var(--sf-c2)` | 24px |
| `--sf-space-4` | `var(--sf-c2)` | 24px | `var(--sf-c6)` | 32px |
| `--sf-space-5` | `var(--sf-c6)` | 32px | `var(--sf-d0)` | 40px |
| `--sf-space-6` | `var(--sf-c6)` | 32px | `var(--sf-d2)` | 48px |
| `--sf-space-7` | `var(--sf-d0)` | 40px | `var(--sf-d6)` | 64px |
| `--sf-space-8` | `var(--sf-d2)` | 48px | `var(--sf-e0)` | 80px |

## Erreurs courantes

Utilisez directement le niveau dans vos styles. Une valeur exprimée en pixels reste fixe lorsque la largeur de la fenêtre change. En ajoutant une échelle numérique au projet, vous auriez deux échelles d’espacement à maintenir en parallèle.
