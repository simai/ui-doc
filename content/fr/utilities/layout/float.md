---
title: "Éléments flottants"
description: "Faites flotter un élément au début ou à la fin de la ligne pour que le texte le contourne de l’autre côté."
---

# Éléments flottants

Les classes `float-*` définissent `float`. L'élément laisse un flux normal et se déplace jusqu'au début ou à la fin de la ligne. Texte et éléments en ligne s'enroulent autour de lui. Utilisez des flottants pour les images et les callouts intégrés dans le texte.

## Exemple

### Direction du flottant

L'étiquette ci-dessus montre la classe appliquée à l'image.

:::example {id="utilities/layout/float" label="float-inline-start, float-inline-end et float-none"}
:::

### Flottants selon la largeur de la fenêtre

Un préfixe de point de rupture applique la classe depuis cette largeur de viewport vers le haut. Redimensionner le viewport. En dessous de `md`, l'image se trouve au-dessus du texte. Dans `md` et plus large, le texte s'enveloppe autour de lui.

:::example {id="utilities/layout/float-responsive" label="float-none et md:float-inline-start"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:float-inline-end`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Côtés logiques

`float-inline-start` flotte l'élément au début de la ligne et `float-inline-end` flotte à l'extrémité. Ce sont les bords gauche et droit dans un document de gauche à droite et les bords droit et gauche dans un document de droite à gauche ( `dir="rtl"` ). Ajoutez la marge sur le côté face au texte: `m-inline-end-*` pour `float-inline-start` et `m-inline-start-*` pour `float-inline-end`.

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="Photographie">
<p>Le texte s'enveloppe autour du côté opposé de l'image et continue en dessous.</p>
```

### Faire flotter un élément uniquement sur les écrans larges

Sur des écrans étroits, un flottant laisse trop peu d'espace pour le texte. Gardez `float-none` comme valeur de base et activez le flottant au point de rupture souhaité :

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="Photographie">
```

### Le conteneur et le bloc suivant

Un élément flottant ne contribue pas à la hauteur de son parent. Appliquez [`flow-root`](/fr/utilities/layout/display/) sur le conteneur pour enfermer le flottant. Appliquez une classe [`clear-*`](/fr/utilities/layout/clear/) au bloc suivant pour le faire démarrer sous le flottant.

## Limites

- `float` n'a aucun effet sur les enfants directs des conteneurs flexibles et de la grille. Utilisez [flex](/fr/utilities/layout/display/) ou la grille pour les colonnes et les flottants pour l'emballage du texte.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Dégagement des flottants](/fr/utilities/layout/clear/)
- [Affichage](/fr/utilities/layout/display/)
- [Marge extérieure](/fr/utilities/indents/margin/)
