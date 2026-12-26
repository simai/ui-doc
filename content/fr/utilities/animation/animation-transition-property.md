---
title: "Propriétés de transition"
description: "Animez un groupe de propriétés, comme les couleurs, les ombres, les transformations ou les dimensions, avec la durée et la courbe du thème."
---

# Propriétés de transition

Les classes `transition-*` sélectionnent les propriétés à animer et appliquent la durée et la courbe du thème. Utilisez-les pour animer une couleur, une ombre, une transformation ou une dimension au survol, à la prise de focus ou lorsqu’une classe change.

## Exemple

### Groupes de propriétés

Survolez les exemples. La couleur du texte, la bordure, l’ombre et l’échelle changent toutes. Le libellé indique la classe appliquée. Seules les propriétés qu’elle couvre changent progressivement. Les autres changent immédiatement.

:::example {id="utilities/animation/animation-transition-property" label="Propriétés animées"}
:::

### Dimensions

Survolez la barre ou placez-y le focus avec Tab pour augmenter sa largeur et sa hauteur. Seule la dimension désignée par la classe change progressivement.

:::example {id="utilities/animation/animation-transition-property-size" label="Transitions de largeur et de hauteur"}
:::

### Largeur de la fenêtre

Un préfixe de largeur active la classe à partir du seuil indiqué. Redimensionnez la fenêtre : la couleur change immédiatement sur les petits écrans, puis progressivement à partir de `md`.

:::example {id="utilities/animation/animation-transition-property-responsive" label="Viewport-dependent transition"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `transition-none` | `transition-property: none` | — |
| `transition-all` | `transition-property: all; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition` | `transition-property: color, background-color, border-color, fill, stroke, opacity, box-shadow, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter, -webkit-text-decoration-color, -webkit-transform, -webkit-filter, -webkit-backdrop-filter; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-colors` | `transition-property: color, background-color, border-color, fill, stroke, -webkit-text-decoration-color; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke; transition-property: color, background-color, border-color, text-decoration-color, fill, stroke, -webkit-text-decoration-color; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-opacity` | `transition-property: opacity; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-shadow` | `transition-property: box-shadow; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-transform` | `transition-property: -webkit-transform; transition-property: transform; transition-property: transform, -webkit-transform; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-width` | `transition-property: width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-height` | `transition-property: height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-size` | `transition-property: width, height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-width` | `transition-property: max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-height` | `transition-property: max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-max-size` | `transition-property: max-width, max-height; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex` | `transition-property: flex, flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-flex-basis` | `transition-property: flex-basis; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `transition-layout` | `transition-property: flex-grow, flex-shrink, flex-basis, width, min-width, max-width; transition-timing-function: var(--sf-ease-move); transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:transition-none`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |
| `--sf-duration-normal` | `0.3S` |

## Utilisation

### Choisissez un groupe de propriétés

À l'exception de `transition-none`, chaque classe utilise `--sf-duration-normal` (0,3 s) et la courbe `--sf-ease-move`.

| Classe | Propriétés animées |
| :--- | :--- |
| `transition` | Couleurs, opacité, ombre, transformation et filtres |
| `transition-colors` | Couleurs du texte, du fond, de la bordure, du soulignement, du remplissage et des traits |
| `transition-opacity` | Opacité |
| `transition-shadow` | Ombre |
| `transition-transform` | Transformation |
| `transition-all` | Toutes les propriétés |
| `transition-none` | Pas de propriétés. Désactive la transition. |

Limiter le groupe réduit le travail du navigateur et rend le résultat plus prévisible qu’avec `transition-all`. Seules les propriétés voulues sont animées.

```html
<button type="button" class="transition-colors hover:color-primary">Bouton</button>
<div class="transition hover:shadow-overlay hover:scale-105">Carte</div>
```

### Dimensions et propriétés flexibles

| Classe | Propriétés animées |
| :--- | :--- |
| `transition-width`, `transition-height`, `transition-size` | Largeur, hauteur ou les deux |
| `transition-max-width`, `transition-max-height`, `transition-max-size` | Contraintes `max-*` |
| `transition-flex`, `transition-flex-basis` | `flex` et `flex-basis` |
| `transition-layout` | `flex-grow`, `flex-shrink`, `flex-basis`, `width`, `min-width`, `max-width` |

Utilisez `transition-layout` pour les panneaux qui passent entre une largeur fixe et `flex-1`.

### Modifier la durée

Les jetons définissent la durée et la courbe d’accélération. Redéfinissez-les sur un bloc pour personnaliser sa transition :

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limites

- `duration-*` et `ease-*` définissent les mêmes propriétés que `transition-*` avec la même spécificité. Leur ordre dans la feuille de style détermine le résultat. Pour personnaliser la durée et la courbe d’un élément portant `transition-*`, modifiez ses jetons.
- Une transition fluide nécessite deux valeurs numériques. Si l’une des valeurs est `auto`, `fit-content` ou `max-content`, la propriété passe immédiatement à la valeur finale.
- Ces classes ne répondent pas à la préférence de mouvement réduit du système ( `prefers-reduced-motion` ).
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Durée de la transition](/fr/utilities/animation/animation-transition-duration/)
- [Courbe d’accélération de la transition](/fr/utilities/animation/animation-transition-timing-function/)
- [Délai de transition](/fr/utilities/animation/animation-transition-delay/)
- [Échelle](/fr/utilities/transform/transform-scale/)
