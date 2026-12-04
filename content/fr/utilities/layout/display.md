---
title: "Affichage"
description: "Définissez comment un élément participe à la mise en page : bloc, en ligne, conteneur flexible ou grid, partie table, ou caché."
---

# Affichage

Les classes d'affichage définissent `display` sur un bloc, un élément en ligne, un conteneur flexible ou grid, une partie de tableau ou un élément caché. Utilisez-les pour modifier le comportement de la mise en page d'une balise ou pour afficher et masquer des éléments à différentes largeurs de viewport.

## Exemple

### Bloc et en ligne

Le même élément est placé à l'intérieur d'un paragraphe avec une largeur et une marge intérieure spécifiés. L'étiquette au-dessus de chaque échantillon identifie sa classe.

:::example {id="utilities/layout/display" label="inline, inline-block et block"}
:::

### Flexible et grille

`flex` et `grid` déposent des enfants directs. Leurs variantes `inline-` font la même chose alors que le conteneur lui-même participe à une ligne de texte.

:::example {id="utilities/layout/display-flex-grid" label="Conteneurs flexibles et à grille"}
:::

### Flottants et conteneurs

`flow-root` contient un flottant. `content` retire la boîte d'emballage pour que ses enfants participent à la mise en page parent. La bordure rouge identifie un enveloppeur qui resterait autrement un élément flexible.

:::example {id="utilities/layout/display-flow" label="flow-root et content"}
:::

### Tableau

Les classes d'affichage de tableaus organisent des blocs ordinaires en rangées et en colonnes. La cellule la plus large détermine sa largeur de colonne.

:::example {id="utilities/layout/display-table" label="Disposition du tableau"}
:::

### Visibilité par largeur de la vue

`hidden` supprime l'élément de la mise en page. Un préfixe de viewport s'applique à partir de la largeur spécifiée vers le haut. Redimensionne le viewport : de `md`, certains échantillons apparaissent, d'autres disparaissent et les derniers changements à une ligne.

:::example {id="utilities/layout/display-responsive" label="préfixes cachés et affichage"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{value}` | `display: inline-{value}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{value}` | `display: table-{value}` | `caption`, `cell`, `column`, `row` |
| `table-{value}-group` | `display: table-{value}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:block`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Bloc et en ligne

`block` démarre une nouvelle ligne et remplit sa largeur. `inline` coule avec du texte, ignore la largeur explicite et n'élargit pas l'espacement des lignes pour la marge intérieure vertical. `inline-block` coule en ligne tout en acceptant les dimensions des blocs et l'espacement. `list-item` crée un bloc avec un marqueur de liste.

```html
<span class="inline-block p-1">En ligne, avec espacement intérieur</span>
```

### Flexible et grille

Les familles d'utilité séparées définissent la direction, l'emballage, l'alignement et les colonnes. `flex` et `grid` permettent leurs mises en page respectives.

```html
<div class="flex gap-1">
  <span class="flex-1">Élément 1</span>
  <span class="flex-1">Élément 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- éléments de grille -->
</div>
```

### Disposition du tableau

`table`, `table-row-group`, `table-row`, `table-cell`, et les classes connexes arrangent des éléments ordinaires comme un tableau. `display-table` est un alias pour `table`. Utilisez `<table>` pour les données tabulaires parce que ces classes d'affichage changent d'apparence sans ajouter de sémantique de tableau.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">Cellulaire 1</div>
      <div class="table-cell">Cellulaire 2</div>
    </div>
  </div>
</div>
```

### Conteneur sans boîte

`content` sets `display: contents`. L'enveloppeur ne génère plus sa propre boîte et ses enfants participent directement à la mise en page parent.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### Afficher ou masquer à un point de rupture

Combiner une classe de base avec une classe préfixée par la fenêtre pour changer la visibilité à un point de rupture.

```html
<nav class="hidden md:block">Visible à partir de md</nav>
<button type="button" class="md:hidden">Visible en dessous de md</button>
```

## Limites

- Un élément avec `content` n'a pas de boîtier, donc son arrière-plan, sa bordure et son espacement intérieur ne sont pas dessinés. Évitez de l'appliquer à des éléments sémantiques tels que boutons, listes et en-têtes de tableau car la technologie d'assistance peut perdre leurs rôles.
- `hidden` masque également l'élément des lecteurs d'écran. Pour cacher uniquement le texte visuel, utilisez [`sr-only`](/fr/utilities/interactivity/sr-only/).
- Cette famille n'a pas de préfixes d'état tels que `hover:hidden`.

## Voir aussi

- [Flexibilisation](/fr/utilities/flex/flexibility/)
- [Les colonnes de modèle de grille](/fr/utilities/grid/grid-template-columns/)
- [Enveloppe flottante](/fr/utilities/layout/float/)
- [Visibilité](/fr/utilities/layout/visibility/)
- [Contenu masqué visuellement](/fr/utilities/interactivity/sr-only/)
