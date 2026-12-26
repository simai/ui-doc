---
title: "Hauteur minimale"
description: "Gardez un élément au moins aussi grand que son parent, la fenêtre ou son contenu, ou retirez la hauteur minimale automatique dans une mise en page flexible."
---

# Hauteur minimale

Les classes de hauteur minimum sont définies `min-height`. Un élément peut croître plus haut que la valeur spécifiée. Utilisez-les lorsqu'un bloc doit remplir au moins la hauteur de son parent ou la fenêtre et encore grandir avec son contenu.

## Exemples

### Hauteur du parent

Le contour en pointillés délimite un parent de hauteur `h-e6`. Avec `min-h-full`, l’élément occupe toute la hauteur du parent, même si sa propre hauteur est fixée à `h-c0`.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### Hauteur du contenu

Chaque échantillon a une hauteur de `h-a8`, moins que le texte ne le nécessite. Sans un minimum, le texte s'étend au-delà du fond. `min-h-min`, `min-h-max` et `min-h-fit` étendre l'élément à sa hauteur de contenu.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max et min-h-fit"}
:::

### Défilement dans une colonne flexible

Par défaut, un élément flex ne rétrécira pas sous sa hauteur de contenu, donc la liste nichée est coupée au cadre au lieu de défiler. Ajout de `min-h-0` supprime le minimum. L'élément prend l'espace restant et la liste défile à l'intérieur.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 dans une colonne flexible"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

[Conditions](/fr/guide/utilities/conditions/) : les préfixes de viewport sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état sont indisponibles. Par exemple, `sm:min-h-full`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

### Choix d'une valeur

- Utilisez `min-h-screen` pour une page ou une section d'introduction qui devrait être au moins aussi grande que le viewport et grandir avec son contenu.
- Utilisez `min-h-full` pour un bloc qui devrait être au moins aussi grand qu'un parent ayant une hauteur spécifiée.
- Utilisez `min-h-0` pour un élément flexible ou grillable avec un contenu défilant.
- Utilisez `min-h-fit` pour un élément à hauteur fixe qui devrait s'étendre pour éviter le texte de coupure.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">Zone défiillable</div>
  </div>
</div>
```

### Minimums selon la largeur de la fenêtre

Un préfixe de point de rupture applique la classe à partir de cette largeur de fenêtre vers le haut.

```html
<section class="md:min-h-screen">Section introductive</section>
```

## Limites

- Cette famille n'a pas d'échelle de taille. Utilisez le [classes de hauteur](/fr/utilities/sizes/height/) pour définir une hauteur spécifique.
- `min-h-full` nécessite un parent ayant une hauteur spécifiée.
- `min-h-screen` est égal à la hauteur de la fenêtre ( `100vh` ). Dans les navigateurs mobiles, cela peut dépasser la zone visible pendant que la barre d'adresse est affichée.
- La hauteur minimale a priorité sur la hauteur et la hauteur maximale.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Hauteur](/fr/utilities/sizes/height/)
- [Hauteur maximale](/fr/utilities/sizes/max-height/)
- [Largeur minimale](/fr/utilities/sizes/min-width/)
- [Débordement](/fr/utilities/layout/overflow/)
