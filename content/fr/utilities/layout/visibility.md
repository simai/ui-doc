---
title: "Visibilité"
description: "Cache un élément tout en préservant sa place dans la mise en page, ou le rend visible à nouveau."
---

# Visibilité

Les classes `visible` et `invisible` sont les mêmes que `visibility`. Un élément invisible n'est ni peint ni cliquable, mais il occupe de l'espace, donc ses voisins restent en place. Utilisez ces classes pour changer de visibilité sans changer la mise en page.

## Exemple

Dans chaque exemple, le deuxième bloc a la classe affichée dans l'étiquette. Pour comparaison, le troisième exemple utilise [`hidden`](/fr/utilities/layout/display/), qui supprime à la fois l'élément et son espace.

:::example {id="utilities/layout/visibility" label="visible, invisible et caché"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `visible` | `visibility: visible` | — |
| `invisible` | `visibility: hidden` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:visible`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Cacher un élément sans déplacer ses voisins

`invisible` laisse l'espace de l'élément vide. Utilisez-le lorsque la mise en page doit rester stable, par exemple pour un bouton qui apparaît après que l'utilisateur a fait une sélection.

```html
<button type="button" class="invisible">Enregistrer</button>
```

### Afficher un élément aux points de rupture sélectionnés

`visible` surpasse `invisible`. Un préfixe de point de rupture applique la classe depuis cette largeur de fenêtre vers le haut :

```html
<div class="invisible md:visible">Visible à partir de md</div>
```

### Choisissez entre invisible, caché et sr-seulement

- `invisible` cache l'élément et conserve son espace.
- [`hidden`](/fr/utilities/layout/display/) masque l'élément et enlève son espace.
- [`sr-only`](/fr/utilities/interactivity/sr-only/) masque visuellement l'élément tout en le gardant disponible pour les lecteurs d'écran.

## Limites

- `invisible` masque également l'élément des lecteurs d'écran et empêche le focus du clavier.
- Un descendant avec `visible` reste visible à l'intérieur d'un parent avec `invisible`.
- Cette famille n'a pas de variantes d'état comme `hover:visible`.

## Voir aussi

- [Affichage](/fr/utilities/layout/display/)
- [Contenu masqué visuellement](/fr/utilities/interactivity/sr-only/)
- [Opacité](/fr/utilities/filters/opacity/)
