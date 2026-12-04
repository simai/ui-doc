---
title: "Noms des utilitaires"
description: "Déchiffrez un nom d’utilitaire pour identifier la propriété, sa valeur et la condition d’application."
---

# Noms des utilitaires

Les noms des utilitaires suivent un modèle commun. En reconnaissant ses différentes parties, vous pouvez lire une classe dans le balisage et déterminer la propriété qu’elle modifie et sa condition d’application.

## Structure d’un nom

Seules la propriété et la valeur sont obligatoires. Ajoutez les autres parties si nécessaire.

```text
[-][condition:][limite-]propriété[-paramètre]-valeur
```

| Partie | Exemple | Signification |
|:---|:---|:---|
| Signe moins | `-m-2` | Valeur négative |
| Condition | `md:`, `hover:`, `cq-md:` | Condition d’application de la règle (voir [Conditions d’application](/fr/guide/utilities/conditions/)) |
| Limite | `min-`, `max-` | Borne inférieure ou supérieure de la propriété |
| Propriété | `p`, `w`, `bg`, `gap` | Propriété modifiée |
| Paramètre | `x`, `top`, `inline-start` | Axe, côté ou angle |
| Valeur | `2`, `1/2`, `c4`, `primary` | La valeur à appliquer (voir [Valeurs](/fr/guide/utilities/values/)) |

Voici comment lire quelques classes courantes :

| Classe | Signification |
|:---|:---|
| `p-2` | Applique le niveau `2` de l’échelle d’espacement à l’intérieur des quatre côtés. |
| `md:p-x-4` | À partir de `md`, applique le niveau `4` comme espacement intérieur sur l’axe de la ligne. |
| `max-w-screen` | Limite la largeur à celle de la fenêtre. |
| `radius-top-inline-end-2` | Arrondit l’angle supérieur du côté de la fin de ligne au niveau `2`. |
| `hover:bg-primary` | Au survol, applique la couleur de fond `primary`. |
| `-lg:m-2` | À partir de `lg`, applique une marge négative de niveau `2`. |

## Noms de propriétés et abréviations

La plupart des utilitaires utilisent un nom de propriété CSS ou une partie reconnaissable de celui-ci, comme dans `overflow-y-auto`, `opacity-5`, `rotate-45`, et `order-first`. Les propriétés fréquemment utilisées ont des noms plus courts :

| Nom | Propriété | Exemple |
|:---|:---|:---|
| `m`, `p` | `margin`, `padding` | `m-auto`, `p-2` |
| `w`, `h` | `width`, `height` | `w-full`, `h-screen` |
| `bg` | Fond | `bg-primary`, `bg-cover` |
| `color` | Couleur du texte | `color-on-surface` |
| `z` | `z-index` | `z-8`, `z--1` |
| `col`, `row` | Placement et espacements dans la grille | `col-span-2`, `row-gap-1` |
| `items`, `self`, `content` | Alignement en flexbox et en grille | `items-cross-center` |

Lorsqu’une valeur suffit à identifier la propriété, la classe porte simplement son nom. C’est le cas pour l’affichage (`block`, `flex`, `grid`, `hidden`), le positionnement (`static`, `relative`, `absolute`, `sticky`, `fixed`), la famille de police (`sans`, `serif`, `mono`), la graisse ou le style de police (`bold`, `italic`) et la troncature du texte (`truncate`).

Vérifiez le nom exact dans le référentiel. La largeur s’abrège en `w-`, mais l’opacité s’écrit toujours `opacity-` : l’abréviation `o-` n’existe pas.

## Paramètres d’axe, de côté et d’angle

Un paramètre suit le nom de la propriété et identifie la partie de l'élément que la propriété affecte.

**Axes.** `x` désigne l’horizontale et `y` la verticale, comme dans `overflow-x-auto`, `gap-y-2` et `scale-x-2`. Les alignements flex et grid utilisent les axes de disposition : `main` suit le flux des éléments, `cross` lui est perpendiculaire. Par exemple : `items-cross-center` et `self-main-end`.

**Côtés.** En vertical, les noms physiques sont `top` et `bottom`. En horizontal, utilisez les **noms logiques** `inline-start` et `inline-end`. Le début de ligne se trouve à gauche dans un document écrit de gauche à droite, et à droite pour l’écriture de droite à gauche.

```html
<p class="p-inline-start-2 m-bottom-1">…</p>
```

Les côtés et alignements horizontaux utilisent uniquement des noms logiques, par exemple `p-inline-start-*`, `m-inline-end-*`, `inline-start-0`, `text-start` et `float-inline-start`. Ces utilitaires n’existent pas sous les formes `left` ou `right`. Voir [Thème et sens de l’écriture](/fr/guide/utilities/conditions/#thème-et-sens-de-l-écriture).

Pour régler les deux côtés d’un axe à la fois, utilisez `x` ou `y` pour l’espacement intérieur (`p-x-2`, `p-y-2`) et `inline` ou `block` pour les marges (`m-inline-auto`, `m-block-2`). Les deux familles utilisent des propriétés logiques. Par exemple, `p-x-2` règle `padding-inline-start` et `padding-inline-end`. Les formes `m-x-*` et `p-inline-*` n’existent pas.

**Angles.** Nommez d’abord le côté vertical, puis le côté horizontal logique, comme dans `radius-top-inline-start-2` et `radius-bottom-inline-end-1/2`. Pour arrondir les deux angles d’un même côté, nommez seulement ce côté, par exemple `radius-top-2` ou `radius-inline-end-2`.

Un paramètre est toujours suivi d’une valeur. Dans `p-top-2`, `top` est un paramètre. Dans `bg-top` et `text-start`, le dernier mot est la valeur.

## Limites avec `min-` et `max-`

Placer la limite **avant** le nom de la propriété, comme dans `min-w-0`, `min-w-fit`, `max-w-full`, `max-w-screen`, et `max-h-screen`.

```text
max-w-screen
│   │ └──── valeur
│   └────── propriété
└────────── limite
```

La position détermine comment lire `min`. Dans `w-min`, c'est la valeur (largeur de contenu minimum). Dans `min-w-0`, il définit une limite inférieure.

## Valeurs négatives

Écrivez le signe moins **devant le nom de classe tout entier**, y compris sa condition éventuelle, comme dans `-m-2`, `-m-top-1`, `-translate-x-1` et `-lg:m-2`. Seules certaines propriétés, comme les marges, la position ou la translation, acceptent les valeurs négatives. L’espacement intérieur ne peut pas être négatif.

Dans `z--1`, le signe moins fait partie de la valeur `-1` de `z-index` : il vient donc après le séparateur.

## Caractères spéciaux dans les noms de classes

Un nom d’utilitaire peut contenir un deux-points (`md:p-2`) ou une barre oblique (`w-1/2`). Écrivez ces caractères tels quels dans l’attribut `class`. Dans un sélecteur CSS ou un sélecteur transmis à `querySelector`, échappez-les, comme dans `.md\:p-2` et `.w-1\/2`.

**Voir aussi:** [Valeurs](/fr/guide/utilities/values/), [Conditions d’application](/fr/guide/utilities/conditions/), et [Thème et sens de l’écriture](/fr/guide/utilities/conditions/#thème-et-sens-de-l-écriture) pour les côtés logiques.
