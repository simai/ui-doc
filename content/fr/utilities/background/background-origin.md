---
title: "Origine de l’arrière-plan"
description: "Choisissez la boîte de référence qui détermine la position et la taille d’une image d’arrière-plan : bordure, marge intérieure ou contenu."
---

# Origine de l’arrière-plan

`bg-origin-*` définit `background-origin`, la zone utilisée pour positionner et tailler l'image d'arrière-plan. Utilisez-la pour démarrer une image sous la bordure ou l'aligner sur le contenu rembourré.

## Exemple

Chaque exemple comporte une bordure en pointillés, une marge intérieure et une image sans répétition dans le coin supérieur gauche. Seule l’origine de l’image change.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding et bg-origin-content"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:bg-origin-border`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

| Classe | Origine de l’arrière-plan |
| :--- | :--- |
| `bg-origin-border` | Bord extérieur |
| `bg-origin-padding` | Bord intérieur (par défaut navigateur) |
| `bg-origin-content` | Bord de contenu |

L'origine affecte les images de fond plutôt que de remplir les couleurs. Il est le plus visible avec une image non répétitive ou une taille de pourcentage: `bg-size-100` avec `bg-origin-content` correspond à la largeur de l'image à la zone de contenu.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

Un préfixe de point de rupture s'applique à partir de cette largeur vers le haut, par exemple `md:bg-origin-border`.

## Limites

- Pour voir l'image sous la bordure, laissez peindre l'arrière-plan. Avec `bg-clip-padding` ou `bg-clip-content`, `bg-origin-border` déplace l'image mais clips la partie sous la bordure.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Zone de peinture de l’arrière-plan](/fr/utilities/background/background-clip/)
- [Position de l’arrière-plan](/fr/utilities/background/background-position/)
- [Taille de l’arrière-plan](/fr/utilities/background/background-size/)
