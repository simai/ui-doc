---
title: "Zone de peinture de l’arrière-plan"
description: "Limitez la zone de peinture de l’arrière-plan à la bordure, à la marge intérieure, au contenu ou aux caractères du texte."
---

# Zone de peinture de l’arrière-plan

`bg-clip-*` définit `background-clip`, en contrôlant où le fond est visible : derrière la bordure, jusqu'au bord de espacement intérieur, derrière le contenu seulement, ou à l'intérieur des lettres. Utilisez-le pour garder le fond hors d'une bordure translucide ou en tirets, ou pour remplir le texte avec un dégradé.

## Exemple

### Bordure, espacement intérieur et contenu

Les trois échantillons ont une bordure et une marge intérieure en tirets. Seul `bg-clip-border` montre l'arrière-plan dans les écarts entre les tirets. Avec `bg-clip-content`, la zone de espacement intérieur reste claire.

:::example {id="utilities/background/background-clip" label="bg-clip-border, bg-clip-padding et bg-clip-content"}
:::

### Arrière-plan dans le texte

`bg-clip-text` conserve le fond à l'intérieur des lettres. Rendez la couleur du texte transparente pour le révéler.

:::example {id="utilities/background/background-clip-text" label="bg-clip-text avec un dégradé"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-clip-border` | `background-clip: border-box` | — |
| `bg-clip-padding` | `background-clip: padding-box` | — |
| `bg-clip-content` | `background-clip: content-box` | — |
| `bg-clip-text` | `background-clip: text` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:bg-clip-border`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

### Choisir un utilitaire

| Classe | Où le fond apparaît |
| :--- | :--- |
| `bg-clip-border` | Jusqu'au bord extérieur (par défaut du navigateur) |
| `bg-clip-padding` | Jusqu'à la limite intérieure, laissant la bordure libre |
| `bg-clip-content` | Derrière le contenu uniquement, à l'exclusion de la marge intérieure |
| `bg-clip-text` | Dans les lettres seulement |

### Texte en dégradé

Combinez `bg-clip-text` avec du texte transparent et un dégradé ou un arrière-plan image.

```html
<h2 class="bg-clip-text color-transparent gr-line-2 gr1-primary gr2-tertiary">
  Dénomination du grade
</h2>
```

### Largeur de la fenêtre

Un préfixe de point de rupture s'applique à cette largeur et au-dessus, par exemple `md:bg-clip-padding`.

## Limites

- Avec `bg-clip-text` et `color-transparent`, le texte est invisible sans image d'arrière-plan. Vérifiez le contraste des dégradés avec la page dans des thèmes clairs et sombres.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Origine de l’arrière-plan](/fr/utilities/background/background-origin/)
- [Type de dégradé](/fr/utilities/background/background-gradient-type/)
- [Couleur du texte](/fr/utilities/text-formatting/text-color/)
