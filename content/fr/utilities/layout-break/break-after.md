---
title: "Saut après un élément"
description: "Contrôle si une nouvelle colonne ou page commence après un élément."
---

# Saut après un élément

Les classes `break-after-*` définissent `break-after` pour permettre, éviter ou forcer une rupture de colonne ou de page immédiatement après un élément. Utilisez-les dans un bloc multicolonne ( [`layout-col-*`](/fr/utilities/layout-break/column/) ) ou dans l'impression quand une section doit terminer une colonne ou une page.

## Exemple

### Plage de colonne

À gauche, les colonnes se remplissent automatiquement. À droite, l'élément 2 a `break-after-column`, donc l'élément 3 démarre la deuxième colonne.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:break-after-auto`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Colonnes

`break-after-column` termine la colonne après l'élément. L'élément suivant démarre une nouvelle colonne même si la colonne actuelle a encore de la place.

```html
<div class="layout-col-2">
  <section class="break-after-column">Première partie</section>
  <section>La deuxième partie commence dans une nouvelle colonne</section>
</div>
```

### Impression

`break-after-page` provoque un saut de page après l’élément. Pour une impression recto verso, `break-after-left` et `break-after-right` avancent d’une ou deux pages pour que la suivante soit à gauche ou à droite. `break-after-all` interrompt simultanément tous les contextes imbriqués, y compris la colonne et la page. Vérifiez le résultat dans l’aperçu avant impression.

```html
<section class="break-after-page">Chapitre 1</section>
<section>Le chapitre 2 commence sur une nouvelle page</section>
```

### Éviter un saut

`break-after-avoid` demande au navigateur d'éviter les ruptures de page et de colonne après l'élément. Utilisez-le après un titre pour garder le titre avec son texte. `break-after-avoid-page` évite seulement les ruptures de page. `break-after-auto` permet au navigateur de décider.

```html
<h2 class="break-after-avoid">Titre de la section</h2>
<p>Premier paragraphe de la section</p>
```

## Limites

- Ces classes ne s'appliquent qu'à l'intérieur d'un bloc multicolonne ou dans l'impression. Elles ne créent pas de ruptures dans des conteneurs flexibles ou à grille.
- Le navigateur peut toujours insérer une pause si l'élément ne convient pas. Le support du navigateur pour `avoid` dans les colonnes est incomplet.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Saut avant un élément](/fr/utilities/layout-break/break-before/)
- [Sauts à l’intérieur d’un élément](/fr/utilities/layout-break/break-inside/)
- [Colonnes](/fr/utilities/layout-break/column/)
- [Affichage dans l'impression](/fr/utilities/print/display-print/)
