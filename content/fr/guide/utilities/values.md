---
title: "Valeurs"
description: "La dernière partie du nom d’un utilitaire indique sa valeur. Les valeurs admises dépendent de la propriété."
---

# Valeurs

La valeur occupe la dernière position dans le nom d’un utilitaire. Chaque propriété admet ses propres valeurs : selon le contexte, un nombre désigne un niveau d’espacement, un pourcentage ou un angle.

## Échelle d’espacement de l’interface

L’échelle comprend les niveaux `0`, `1/4`, `1/3`, `1/2` et `1` à `8`. Les utilitaires de marge et d’espacement (`p-`, `m-`, `gap-`, `space-x-`) acceptent les niveaux de cette échelle sémantique. Chaque niveau renvoie à une variable `--sf-space-*` :

```css
.p-2 { padding: var(--sf-space-2); }
```

Ces valeurs sont **proportionnelles** : le niveau `2` est supérieur à `1`, et `1/2` est inférieur à `1`. Les composants utilisent la même échelle de tailles. Les niveaux fractionnaires servent aux petits espacements, les niveaux entiers aux plus grands. Voir [Étapes proportionnelles](/fr/guide/size-and-type/scales/#niveaux-proportionnels) et [Échelle d'espacement](/fr/guide/size-and-type/spacing/#échelle-d-espacement).

Les variables s’adaptent à la largeur disponible. Sur un écran étroit, `--sf-space-1` vaut `--sf-b2`. À partir de `lg`, elle vaut `--sf-b6`. La même classe `p-1` donne ainsi plus d’espacement intérieur sur un écran large. Pour les espacements courants d’une interface, l’échelle suffit souvent sans ajouter de condition de largeur (voir [Modes mobile et bureau](/fr/guide/utilities/conditions/#modes-mobile-et-bureau)). Le [tableau des espacements](/fr/guide/size-and-type/spacing-scale/) donne les valeurs mobiles et de bureau pour chaque niveau.

Les classes de `text-1` à `text-12` ainsi que les classes fractionnaires de `text-1/4` à `text-1/2` lisent le corps et la hauteur de ligne dans les variables typographiques. Voir [Typographie](/fr/guide/size-and-type/typography/).

## Valeurs absolues de `a0` à `i9`

Pour une dimension précise, utilisez l’échelle primitive. Chaque valeur associe une lettre et un chiffre, de `a0` à `i9`, et renvoie à une variable de `--sf-a0` à `--sf-i9` exprimée en `rem`.

```html
<div class="w-c4 h-b8">…</div>
<div class="p-b4">…</div>
```

Les utilitaires de dimensionnement, d’espacement, de positionnement et de translation acceptent des valeurs absolues, comme dans `p-a4`, `m-top-b2`, `top-c0` et `translate-x-a8`. Réservez-les aux dimensions fixes : une icône, un avatar ou une colonne de largeur déterminée. Pour l’espacement courant, privilégiez l’[échelle de l’interface](#échelle-d-espacement-de-l-interface), qui s’adapte à l’écran.

La valeur spéciale `px` correspond à un pixel CSS, pour un trait fin (`h-px`). Les utilitaires n’acceptent aucune autre valeur en pixels. Les mesures en pixels des tableaux servent à la comparaison et supposent que `1rem = 16px`.

## Fractions, pourcentages et dimensions de la fenêtre

Utilisez une **fraction** pour dimensionner un élément par rapport à son parent, comme dans `w-1/2`, `w-2/3`, `w-3/4` et `w-5/12`. Les dénominateurs admis sont 2, 3, 4, 5, 6 et 12. Les douzièmes correspondent à une grille de douze colonnes. Pour 100 %, utilisez `full` (`w-full`, `h-full`).

La largeur accepte aussi des **pourcentages** entiers de 1 à 99. Par exemple, `w-23` définit `width: 23%`.

Pour dimensionner un élément par rapport à la fenêtre, utilisez `screen`, comme dans `w-screen`, `h-screen`, `h-screen-1/2` et `min-w-screen`.

La hauteur minimale peut suivre la fenêtre avec `min-h-screen`. Sur les navigateurs mobiles dont la barre d’adresse modifie la hauteur disponible, utilisez `h-screen-small`, `h-screen-large` ou `h-screen-dynamic`. Ces classes reposent sur les unités de fenêtre correspondantes, via les variables du framework.

Pour dimensionner le contenu, utilisez `min`, `max` ou `fit`, par exemple `w-min`, `w-fit` et `min-w-fit`. Pour les pistes de grille, la valeur `fr` est disponible avec `auto-cols-fr` et `auto-rows-fr`.

## Valeurs nommées et paires de valeurs opposées

De nombreuses propriétés acceptent des valeurs nommées telles que `auto`, `none`, `hidden`, `scroll`, `cover`, `contain` et `subgrid`. Les propriétés à deux états utilisent des paires : `italic` et `italic-none`, `visible` et `invisible`, `grow` et `grow-none`, ou `shrink` et `shrink-none`.

## Valeurs numériques propres à une propriété

Certains utilitaires acceptent un ensemble fixe de nombres avec des significations propres à la propriété :

- Les valeurs de rotation et d’inclinaison s’expriment en degrés : par exemple `rotate-45` (45°), `rotate-90` et `skew-x-3`. Les angles disponibles sont 0, 1, 2, 3, 5, 15, 45, 90 et 180 degrés ; l’inclinaison est limitée à 15 degrés.
- L'opacité utilise des dixièmes. `opacity-5` est 0,5, et `opacity-full` est 1.
- L'ordre utilise une position de `order-1` à `order-12`, plus `order-first` et `order-last`.
- L’ordre d’empilement utilise les niveaux `z-0` à `z-9`, ainsi que `z--1` et `z-auto`.
- Les rapports d'aspect spécifient la largeur par rapport à la hauteur, comme dans `aspect-16x9` et `aspect-1x1`.

## Couleurs

Un utilitaire de couleur utilise un **rôle de couleur**. Chaque rôle fournit la couleur adaptée au thème clair ou sombre. Voir [Rôles de couleur](/fr/guide/colour/colour-roles/).

```html
<div class="bg-primary color-on-primary">…</div>
<div class="bg-surface-container border-1 border-outline-variant">…</div>
```

Choisissez un rôle de fond (`bg-primary`, `bg-surface-container`) et le rôle `on-` correspondant pour le texte (`color-on-primary`, `color-on-surface`). Utilisez `border-outline` pour le contour des contrôles et `border-outline-variant` pour délimiter les zones.

Les valeurs spéciales comprennent `inherit` pour reprendre la couleur du parent, `current` pour utiliser celle du texte (notamment sur une bordure ou une icône) et `transparent`.

Les tons individuels des palettes n’ont pas de classes utilitaires. Utilisez les rôles pour les couleurs de l’interface. Si vous avez besoin d’un ton qui n’est couvert par aucun rôle, référez-vous à la [palette statique](/fr/guide/colour/palettes/#palette-statique).

## Direction et alignement

La direction et l'alignement peuvent apparaître comme valeur dans un nom d’utilitaire :

| Valeur | Utilisation |
|:---|:---|
| `row`, `col` | Direction en flexbox, par exemple `flex-row` et `flex-col` |
| `x`, `y` | Axe pour les opérations telles que répétition, redimensionnement et défilement: `bg-repeat-x`, `resize-y`, `snap-x` |
| `start`, `end`, `center` | Alignement le long d'un axe, dans le respect de la direction d'écriture |
| `between`, `around`, `evenly` | Répartition de l'espace libre |
| `stretch`, `baseline` | Étirement ou alignement sur la ligne de base |
| `top`, `middle`, `bottom` | Alignement vertical à l'intérieur d'une ligne, comme dans `text-middle` |

`start` et `end` sont des valeurs logiques. Dans un document de droite à gauche, `text-start` aligne le texte à droite.

**Voir aussi:** [Rôles de couleur](/fr/guide/colour/colour-roles/), [Étapes proportionnelles](/fr/guide/size-and-type/scales/#niveaux-proportionnels), [Échelle d'espacement](/fr/guide/size-and-type/spacing/#échelle-d-espacement), et [Typographie](/fr/guide/size-and-type/typography/) pour les variables de texte.
