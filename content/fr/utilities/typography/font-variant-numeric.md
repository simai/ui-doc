---
title: "Variantes numériques"
description: "Active les fonctionnalités numériques de police telles que les figures tabulaires, les fractions et les zéros réduits."
---

# Variantes numériques

Les classes `num-*` permettent de définir les caractéristiques OpenType pour les nombres. Utilisez `num-tabular` dans les tables et les compteurs pour aligner les chiffres par valeur de place. D'autres variantes sont utiles pour les fractions, les ordinaux et le code.

## Exemple

### Variantes

L'étiquette ci-dessus montre sa classe. L'exemple ne change que si la police supporte cette fonction.

:::example {id="utilities/typography/font-variant-numeric" label="Variantes numériques"}
:::

### Chiffres proportionnels et tabulaires

Avec `num-tabular`, tous les chiffres ont la même largeur et se lignent en colonnes.

:::example {id="utilities/typography/font-variant-numeric-tabular" label="num-proportional et num-tabular"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `num-ordinal` | `font-feature-settings: var(--sf-text-num-ordinal); font-variant-numeric: var(--sf-text-num-ordinal)` | — |
| `num-slashed-zero` | `font-feature-settings: var(--sf-text-num-slashed-zero); font-variant-numeric: var(--sf-text-num-slashed-zero)` | — |
| `num-lining` | `font-feature-settings: var(--sf-text-num-lining); font-variant-numeric: var(--sf-text-num-lining)` | — |
| `num-oldstyle` | `font-feature-settings: var(--sf-text-num-oldstyle); font-variant-numeric: var(--sf-text-num-oldstyle)` | — |
| `num-proportional` | `font-feature-settings: var(--sf-text-num-proportional); font-variant-numeric: var(--sf-text-num-proportional)` | — |
| `num-tabular` | `font-feature-settings: var(--sf-text-num-tabular); font-variant-numeric: var(--sf-text-num-tabular)` | — |
| `num-diagonal` | `font-feature-settings: var(--sf-text-num-diagonal); font-variant-numeric: var(--sf-text-num-diagonal)` | — |
| `num-stacked-fractions` | `font-feature-settings: var(--sf-text-num-stacked-fractions); font-variant-numeric: var(--sf-text-num-stacked-fractions)` | — |
| `num-normal` | `font-feature-settings: var(--sf-text-num-normal); font-variant-numeric: var(--sf-text-num-normal)` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Effet |
|:---|:---|
| `num-tabular` | chiffres de largeur égale pour les tableaux, les prix et les minuteries |
| `num-proportional` | chiffres de largeur variable pour le texte du corps |
| `num-lining` | chiffres aussi hauts que les lettres majuscules |
| `num-oldstyle` | chiffres de taille minuscule avec ascendants et descendeurs |
| `num-slashed-zero` | a zéro réduit, distinct de la lettre O |
| `num-ordinal` | Suffix ordinaux surscript (1er) |
| `num-diagonal` | fractions avec une barre diagonale |
| `num-stacked-fractions` | fractions avec une barre horizontale |
| `num-normal` | désactive les variantes numériques |

```html
<td class="text-end num-tabular">1,204.50</td>
```

## Limites

- Chaque classe définit la propriété `font-variant-numeric` entière, donc la dernière de la cascade gagne. Pour combiner des fonctions telles que des figures tabulaires et un zéro réduit, définir une classe personnalisée :

  ```css
  .num-code {
    font-variant-numeric: tabular-nums slashed-zero;
  }
  ```

- La police doit prendre en charge la fonction. Sinon, elle affiche des chiffres ordinaires.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Famille de polices](/fr/utilities/typography/font-family/)
- [Alignement du texte](/fr/utilities/typography/text-align/)
