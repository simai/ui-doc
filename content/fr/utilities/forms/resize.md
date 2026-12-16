---
title: "Redimensionnement"
description: "Permettre ou empêcher de glisser le coin d'une zone de texte ou de bloc pour le redimensionner."
---

# Redimensionnement

Les classes `resize-*` définissent `resize`, en contrôlant si et dans quelles directions les utilisateurs peuvent faire glisser un élément en bas à droite. Utilisez-les sur les zones de texte et les blocs défilables.

## Exemple

### Zone textuelle

Faites glisser le coin inférieur droit d'un champ. La légende sous chaque champ montre sa classe.

:::example {id="utilities/forms/resize" label="resize, resize-x, resize-y, resize-none"}
:::

### Bloc

Un bloc régulier affiche une poignée redimensionnée uniquement si son `overflow` est réglé à une valeur autre que `visible`.

:::example {id="utilities/forms/resize-block" label="resize sur un bloc avec et sans overflow-auto"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `resize-none` | `--sf-resize: none; resize: var(--sf-resize)` | — |
| `resize-y` | `--sf-resize: vertical; resize: var(--sf-resize)` | — |
| `resize-x` | `--sf-resize: horizontal; resize: var(--sf-resize)` | — |
| `resize` | `--sf-resize: both; resize: var(--sf-resize)` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Direction |
| :--- | :--- |
| `resize` | Le long des deux axes |
| `resize-y` | Sur le plan vertical seulement |
| `resize-x` | horizontaux uniquement |
| `resize-none` | Résize désactivé |

Une grille Form Ìs détermine habituellement la largeur du champ, donc permettre à ses zones de texte de redimensionner verticalement.

```html
<textarea class="resize-y w-full" rows="4"></textarea>
```

La classe stocke la valeur choisie dans `--sf-resize` sur l'élément lui-même et la lit à partir de là.

## Limites

- Un bloc nécessite également une classe [`overflow-*`](/fr/utilities/layout/overflow/) définie à `auto`, `hidden`, ou `scroll`. Un `textarea` a déjà une valeur de débordement appropriée.
- Un utilisateur peut faire glisser un élément avec `resize-x` ou `resize` au-delà de sa largeur parent. Utilisez `max-w-*` pour définir une limite.
- Certains navigateurs mobiles n'ont pas de poignée de redimensionnement glissant.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Débordement](/fr/utilities/layout/overflow/)
- [Champs d'entrée](/fr/components/forms/inputs/)
