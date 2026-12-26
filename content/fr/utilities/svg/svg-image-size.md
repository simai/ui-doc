---
title: "Taille de l'image SVG"
description: "Définir la largeur et la hauteur des icônes sur l'échelle de taille du texte."
---

# Taille de l'image SVG

Les classes `svg-*` définissent un élément largeur et hauteur sur l'échelle de taille du texte. Par exemple, `svg-3` correspond à la taille de police de `text-3`. Utilisez la même étape pour une icône SVG et le texte à côté de celle-ci.

## Exemple

### Échelle

Étapes de `svg-1/4` à `svg-12`.

:::example {id="utilities/svg/svg-image-size" label="Échelle de taille"}
:::

### À côté du texte

Une icône et un texte à la même étape utilisent la même taille.

:::example {id="utilities/svg/svg-image-size-text" label="svg-* beside text-*"}
:::

### Largeur de la fenêtre

Un préfixe de viewport s'applique à la largeur spécifiée et au-dessus. Redimensionner le viewport : l'icône grandit à `md` et encore à `xl`.

:::example {id="utilities/svg/svg-image-size-responsive" label="Taille de l'icône responsive"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `svg-1/4` | `width: var(--sf-text-size-1/4); height: var(--sf-text-size-1/4); line-height: var(--sf-text-height-1/4)` | — |
| `svg-1/3` | `width: var(--sf-text-size-1/3); height: var(--sf-text-size-1/3); line-height: var(--sf-text-height-1/3)` | — |
| `svg-1/2` | `width: var(--sf-text-size-1/2); height: var(--sf-text-size-1/2); line-height: var(--sf-text-height-1/2)` | — |
| `svg-1` | `width: var(--sf-text-size-1); height: var(--sf-text-size-1); line-height: var(--sf-text-height-1)` | — |
| `svg-2` | `width: var(--sf-text-size-2); height: var(--sf-text-size-2); line-height: var(--sf-text-height-2)` | — |
| `svg-3` | `width: var(--sf-text-size-3); height: var(--sf-text-size-3); line-height: var(--sf-text-height-3)` | — |
| `svg-4` | `width: var(--sf-text-size-4); height: var(--sf-text-size-4); line-height: var(--sf-text-height-4)` | — |
| `svg-5` | `width: var(--sf-text-size-5); height: var(--sf-text-size-5); line-height: var(--sf-text-height-5)` | — |
| `svg-6` | `width: var(--sf-text-size-6); height: var(--sf-text-size-6); line-height: var(--sf-text-height-6)` | — |
| `svg-7` | `width: var(--sf-text-size-7); height: var(--sf-text-size-7); line-height: var(--sf-text-height-7)` | — |
| `svg-8` | `width: var(--sf-text-size-8); height: var(--sf-text-size-8); line-height: var(--sf-text-height-8)` | — |
| `svg-9` | `width: var(--sf-text-size-9); height: var(--sf-text-size-9); line-height: var(--sf-text-height-9)` | — |
| `svg-10` | `width: var(--sf-text-size-10); height: var(--sf-text-size-10); line-height: var(--sf-text-height-10)` | — |
| `svg-11` | `width: var(--sf-text-size-11); height: var(--sf-text-size-11); line-height: var(--sf-text-height-11)` | — |
| `svg-12` | `width: var(--sf-text-size-12); height: var(--sf-text-size-12); line-height: var(--sf-text-height-12)` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:svg-1/4`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-text-size-1/4` | `var(--sf-text--size-1\/4)` |
| `--sf-text-height-1/4` | `var(--sf-text--height-1\/4)` |
| `--sf-text-size-1/3` | `var(--sf-text--size-1\/3)` |
| `--sf-text-height-1/3` | `var(--sf-text--height-1\/3)` |
| `--sf-text-size-1/2` | `var(--sf-text--size-1\/2)` |
| `--sf-text-height-1/2` | `var(--sf-text--height-1\/2)` |
| `--sf-text-size-1` | `var(--sf-text--size-1)` |
| `--sf-text-height-1` | `var(--sf-text--height-1)` |
| `--sf-text-size-2` | `var(--sf-text--size-2)` |
| `--sf-text-height-2` | `var(--sf-text--height-2)` |
| `--sf-text-size-3` | `var(--sf-text--size-3)` |
| `--sf-text-height-3` | `var(--sf-text--height-3)` |
| `--sf-text-size-4` | `var(--sf-text--size-4)` |
| `--sf-text-height-4` | `var(--sf-text--height-4)` |
| `--sf-text-size-5` | `var(--sf-text--size-5)` |
| `--sf-text-height-5` | `var(--sf-text--height-5)` |
| `--sf-text-size-6` | `var(--sf-text--size-6)` |
| `--sf-text-height-6` | `var(--sf-text--height-6)` |
| `--sf-text-size-7` | `var(--sf-text--size-7)` |
| `--sf-text-height-7` | `var(--sf-text--height-7)` |
| `--sf-text-size-8` | `var(--sf-text--size-8)` |
| `--sf-text-height-8` | `var(--sf-text--height-8)` |
| `--sf-text-size-9` | `var(--sf-text--size-9)` |
| `--sf-text-height-9` | `var(--sf-text--height-9)` |
| `--sf-text-size-10` | `var(--sf-text--size-10)` |
| `--sf-text-height-10` | `var(--sf-text--height-10)` |
| `--sf-text-size-11` | `var(--sf-text--size-11)` |
| `--sf-text-height-11` | `var(--sf-text--height-11)` |
| `--sf-text-size-12` | `var(--sf-text--size-12)` |
| `--sf-text-height-12` | `var(--sf-text--height-12)` |

Dans CSS, échappez à la barre oblique dans le nom, comme dans `var(--sf-text-size-1\/4)`.

## Utilisation

### Étapes

`svg-{step}` lit sa largeur et sa hauteur de `--sf-text-size-{step}`, le même jeton qui définit la taille de la police pour `text-{step}`. L'icône reste alignée avec le texte lorsque l'échelle de texte change.

```html
<span class="flex items-center gap-1 text-2">
  <svg class="svg-2 fill-current" viewBox="0 0 24 24" aria-hidden="true">…</svg>
  Favoris
</span>
```

La classe taille n'importe quel élément, y compris un `<img>` qui charge un fichier SVG.

## Limites

- La classe définit la largeur et la hauteur à la même valeur. Une icône avec un rapport d'aspect différent s'intègre à l'intérieur de ce carré selon son `viewBox`.
- La classe définit également l'étape de texte `line-height`. Cela n'affecte pas l'élément `<svg>` lui-même.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Couleur de remplissage](/fr/utilities/svg/svg-fill-color/)
- [Épaisseur du trait](/fr/utilities/svg/svg-stroke-width/)
