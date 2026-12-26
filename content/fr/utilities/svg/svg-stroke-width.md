---
title: "Épaisseur du trait"
description: "Réglez l’épaisseur d’un trait SVG sur une échelle de 0 à 10 px."
---

# Épaisseur du trait

`stroke-0` par `stroke-10` définissez `stroke-width` sur les formes SVG. Utilisez-les pour les icônes de lignes, les diagrammes et les graphiques.

## Exemple

### Échelle

Chaque numéro d'étape donne la largeur en pixels lorsque `1rem = 16px`. Dans l'exemple, un pixel de dessin est égal à un pixel d'écran.

:::example {id="utilities/svg/svg-stroke-width" label="Échelle de largeur du cours"}
:::

### Largeur de la fenêtre

Un préfixe de viewport s'applique à la largeur spécifiée et au-dessus. Redimensionner le viewport : la course devient plus épaisse à `md` et encore à `xl`.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="Largeur du trait réactive"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:stroke-1`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Utilisation

### Échelle

| Classe | Jeton | Largeur |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px... 9px |
| `stroke-10` | `--sf-b0` | 10px |

### Échelle de dessin

La largeur du trait utilise des unités CSS mais rend dans le système de coordonnées SVG. Si la `viewBox` est la moitié de la taille rendue de l'élément, la course apparaît deux fois plus épaisse. Une icône de 48px avec `viewBox="0 0 24 24"` et `stroke-2` rend une ligne de 4px.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limites

- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Couleur du trait](/fr/utilities/svg/svg-stroke-color/)
- [Extrémités des traits](/fr/utilities/svg/svg-stroke-line-cap/)
- [Jointures des traits](/fr/utilities/svg/svg-stroke-line-join/)
