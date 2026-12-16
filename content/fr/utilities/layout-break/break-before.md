---
title: "Saut avant un élément"
description: "Contrôle si un élément démarre une nouvelle colonne ou page."
---

# Saut avant un élément

Les classes `break-before-*` définissent `break-before` pour permettre, éviter ou forcer une rupture de colonne ou de page avant un élément. Utilisez-les dans un bloc multicolonne ( [`layout-col-*`](/fr/utilities/layout-break/column/) ) ou dans l'impression quand une section devrait démarrer une nouvelle colonne ou page.

## Exemple

### Plage de colonne

À gauche, les colonnes se remplissent automatiquement. À droite, l'élément 2 a `break-before-column`, donc la deuxième colonne commence par l'élément 2 et les éléments suivants s'écoulent après.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:break-before-auto`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Colonnes

`break-before-column` démarre une nouvelle colonne à l'élément même si la colonne précédente a encore de la place.

```html
<div class="layout-col-2">
  <section>Première partie</section>
  <section class="break-before-column">La deuxième partie commence dans une nouvelle colonne</section>
</div>
```

### Impression

`break-before-page` place l’élément au début d’une nouvelle page. Pour une impression recto verso, `break-before-left` et `break-before-right` avancent d’une ou deux pages pour disposer l’élément sur une page de gauche ou de droite. `break-before-all` interrompt simultanément tous les contextes imbriqués, y compris la colonne et la page. Vérifiez le résultat dans l’aperçu avant impression.

```html
<section>Chapitre 1</section>
<section class="break-before-page">Le chapitre 2 commence sur une nouvelle page</section>
```

### Éviter un saut

`break-before-avoid` demande au navigateur d'éviter les ruptures de colonne et de page avant l'élément, par exemple avant une légende de chiffre. `break-before-avoid-page` évite seulement les ruptures de page. `break-before-auto` permet au navigateur de décider.

```html
<figure>
  <img src="chart.png" alt="Graphique">
  <figcaption class="break-before-avoid">Légende graphique</figcaption>
</figure>
```

## Limites

- Ces classes ne s'appliquent qu'à l'intérieur d'un bloc multicolonne ou dans l'impression. Elles ne créent pas de ruptures dans des conteneurs flexibles ou à grille.
- Le navigateur peut toujours insérer une pause si l'élément ne convient pas. Le support du navigateur pour `avoid` dans les colonnes est incomplet.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Saut après un élément](/fr/utilities/layout-break/break-after/)
- [Sauts à l’intérieur d’un élément](/fr/utilities/layout-break/break-inside/)
- [Colonnes](/fr/utilities/layout-break/column/)
- [Affichage dans l'impression](/fr/utilities/print/display-print/)
