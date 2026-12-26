---
title: "Définition des colonnes de la grille"
description: "Diviser un conteneur en un nombre spécifié de colonnes à largeur égale."
---

# Définition des colonnes de la grille

Les classes `grid-col-*` définissent `grid-template-columns`, définissant le nombre de colonnes dans un conteneur de grille. Les colonnes ont des largeurs égales et les éléments les remplissent de gauche à droite. Utilisez ces classes avec [`grid`](/fr/utilities/layout/display/) pour les grilles de cartes, les formulaires et les mises en page.

## Exemple

### Nombre de colonnes

L'étiquette ci-dessus montre la classe du contenant.

:::example {id="utilities/grid/grid-template-columns" label="grid-col-2, grid-col-3, grid-col-4, grid-col-6"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. La grille a une colonne sur des écrans étroits, deux de `sm` vers le haut et quatre de `lg` vers le haut.

:::example {id="utilities/grid/grid-template-columns-responsive" label="grid-col-1 sm:grid-col-2 lg:grid-col-4"}
:::

### Grille imbriquée

`grid-col-subgrid` hérite des colonnes de grille parentale, donc les éléments du bloc niché s'alignent avec les colonnes de grille parentale.

:::example {id="utilities/grid/grid-template-columns-subgrid" label="grid-col-subgrid"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `grid-col-1` | `grid-template-columns: repeat(1, minmax(0, 1fr))` | — |
| `grid-col-{value}` | `grid-template-columns: repeat({value}, minmax(0, 1fr))` | `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12` |
| `grid-col-none` | `grid-template-columns: none` | — |
| `grid-col-subgrid` | `grid-template-columns: subgrid` | — |
| `grid-col-fit` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-f2)), 1fr))` | — |
| `grid-col-fit-{value}` | `grid-template-columns: repeat(auto-fit, minmax(min(100%, var(--sf-{value})), 1fr))` | `f0`, `f2`, `f6`, `g0`, `g2`, `g6` |

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:grid-col-1`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes utilisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et réglage de thème qui l'utilise. Définissez le jeton dans le thème de votre projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/) pour la liste complète.

| Variable | Valeur par défaut |
| :--- | :--- |
| `--sf-f2` | `12rem` |
| `--sf-f0` | `10rem` |
| `--sf-f6` | `16rem` |
| `--sf-g0` | `20rem` |
| `--sf-g2` | `24rem` |
| `--sf-g6` | `32rem` |

## Utilisation

### Choisir une classe

- `grid-col-1` par `grid-col-12` crée des colonnes à largeur égale. Utilisez les classes [`col-span-*`](/fr/utilities/grid/grid-column/) sur un élément pour couvrir plusieurs colonnes.
- `grid-col-none` supprime le modèle. La grille crée automatiquement des colonnes et les classes [`auto-cols-*`](/fr/utilities/grid/grid-auto-columns/) définissent leur largeur.
- Utilisez `grid-col-subgrid` sur un bloc qui couvre plusieurs colonnes dans sa grille mère.

### Grille de cartes

```html
<div class="grid grid-col-1 sm:grid-col-2 lg:grid-col-3 gap-2">
  <article>Carte</article>
  <article>Carte</article>
  <article>Carte</article>
</div>
```

### Douze colonnes

```html
<div class="grid grid-col-12 gap-2">
  <aside class="col-span-12 md:col-span-3">Groupe</aside>
  <main class="col-span-12 md:col-span-9">Contenu</main>
</div>
```

## Limites

- Les colonnes utilisent `minmax(0, 1fr)`. Un mot long ou une image large peut déborder une colonne sans l'élargir.
- Toutes les colonnes de modèle ont la même largeur. Ces classes ne définissent pas les largeurs individuelles des colonnes.
- L'ordre de colonne suit la direction d'écriture. Avec `dir="rtl"`, la première colonne est à droite.

## Voir aussi

- [Étendue sur plusieurs colonnes](/fr/utilities/grid/grid-column/)
- [Définition des lignes de la grille](/fr/utilities/grid/grid-template-rows/)
- [Espacement entre les éléments](/fr/utilities/grid-and-flexbox-utilities/gap/)
- [Affichage](/fr/utilities/layout/display/)
