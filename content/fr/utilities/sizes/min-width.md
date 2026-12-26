---
title: "Largeur minimale"
description: "Gardez un élément au moins aussi large que son parent ou son contenu, ou retirez la largeur minimale automatique dans une disposition flexible."
---

# Largeur minimale

Classes de largeur minimum définies `min-width`. Un élément peut grandir plus large que la valeur spécifiée. Un choix commun est `min-w-0`, qui permet à un élément flex rétrécir si long texte peut être tronqué avec une ellipse.

## Exemples

### Tronquer le texte dans un conteneur flexible en ligne

Par défaut, un élément flex ne rétrécira pas sous sa largeur de contenu. Un nom de fichier long reste à pleine longueur et pousse l'étiquette au-delà du bord. Avec `min-w-0`, l'élément rétrécit et le texte se tronque avec une ellipse.

:::example {id="utilities/sizes/min-width" label="min-w-0 dans une ligne flexible"}
:::

### Largeur du contenu et du parent

Le contour tiret marque le parent. Tous les échantillons utilisent `w-0`, donc leur minimum détermine leur largeur. `min-w-min` correspond au mot le plus long. `min-w-max` correspond à toute la ligne même si elle s'étend au-delà du parent. `min-w-fit` correspond à la ligne jusqu'à la largeur parent. `min-w-full` correspond à la largeur parent.

:::example {id="utilities/sizes/min-width-content" label="min-w-min, min-w-max, min-w-fit et min-w-full"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `min-w-min` | `min-width: -webkit-min-content; min-width: -moz-min-content; min-width: min-content` | — |
| `min-w-max` | `min-width: -webkit-max-content; min-width: -moz-max-content; min-width: max-content` | — |
| `min-w-fit` | `min-width: -webkit-fit-content; min-width: -moz-fit-content; min-width: fit-content` | — |
| `min-w-full` | `min-width: 100%` | — |
| `min-w-0` | `min-width: 0` | — |
| `min-w-measure-20` | `min-width: var(--sf-measure-20)` | — |
| `min-w-measure-28` | `min-width: var(--sf-measure-28)` | — |
| `min-w-measure-36` | `min-width: var(--sf-measure-36)` | — |
| `min-w-measure-44` | `min-width: var(--sf-measure-44)` | — |
| `min-w-measure-52` | `min-width: var(--sf-measure-52)` | — |
| `min-w-measure-64` | `min-width: var(--sf-measure-64)` | — |
| `min-w-measure-80` | `min-width: var(--sf-measure-80)` | — |
| `min-w-measure-96` | `min-width: var(--sf-measure-96)` | — |

[Conditions](/fr/guide/utilities/conditions/) : les préfixes de viewport sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état sont indisponibles. Par exemple, `sm:min-w-min`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes utilisent des jetons de thème. Changer un jeton affecte chaque classe, composant et règle de thème qui l'utilise. Définissez le jeton dans votre thème de projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/) pour la liste complète.

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |

## Utilisation

### Choix d'une valeur

- Utilisez `min-w-0` pour un élément flexible ou grid contenant du texte qui devrait envelopper ou tronquer.
- Utilisez `min-w-max` pour un bouton ou une étiquette dont le texte doit rester sur une ligne.
- Utilisez `min-w-full` pour un élément qui devrait être au moins aussi large que son parent, comme un tableau dans un enveloppeur de défilement.

```html
<div class="flex items-center gap-2">
  <img class="w-c0 h-c0" src="file.svg" alt="">
  <div class="flex-1 min-w-0">
    <p class="truncate">Un nom de fichier très long.pdf</p>
  </div>
  <span>PDF</span>
</div>

<div class="overflow-x-auto">
  <table class="min-w-full">…</table>
</div>
```

### Minimums selon la largeur de la fenêtre

Un préfixe de point de rupture applique la classe à partir de cette largeur de fenêtre vers le haut.

```html
<div class="min-w-0 md:min-w-max">…</div>
```

## Limites

- Cette famille n'a pas d'échelle de taille. Utilisez le [classes de largeur](/fr/utilities/sizes/width/) pour définir une largeur spécifique.
- La largeur minimale a priorité sur la largeur et la largeur maximale.
- `min-w-max` et `min-w-full` peuvent rendre un élément plus large que son parent, provoquant un défilement horizontal sur des écrans étroits.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Largeur](/fr/utilities/sizes/width/)
- [Largeur maximale](/fr/utilities/sizes/max-width/)
- [Hauteur minimale](/fr/utilities/sizes/min-height/)
- [Débordement de texte](/fr/utilities/typography/text-overflow/)
- [Flexibilité](/fr/utilities/flex/flexibility/)
