---
title: "Colonnes"
description: "Déplace le contenu d'un bloc dans un nombre spécifié de colonnes, comme le texte de journal."
---

# Colonnes

Les classes `layout-col-*` définissent `column-count`, laissant le contenu couler d'une colonne à la suivante comme le texte de journal. Utilisez-les pour le texte long, les listes et les cartes de différentes hauteurs. Utilisez [maillage](/fr/utilities/grid/grid-template-columns/) pour les cellules disposées en rangées.

## Exemple

### Nombre de colonnes

Six articles identiques sont disposés en deux, trois ou quatre colonnes. Le navigateur équilibre les hauteurs des colonnes.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### Largeur de la fenêtre

Un préfixe de point de rupture applique la classe depuis cette largeur de fenêtre vers le haut. Redimensionne la fenêtre. Le texte utilise une colonne sur des écrans étroits, deux de `md` vers le haut et trois de `xl` vers le haut.

:::example {id="utilities/layout-break/column-responsive" label="Nombre de colonnes par largeur de la vue"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:layout-col-1`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Colonnes et espacement

Définir l'espacement des colonnes avec [`col-gap-*`](/fr/utilities/layout-break/column-gap/). Le contrôle se rompt avec [`break-before-*`](/fr/utilities/layout-break/break-before/), [`break-after-*`](/fr/utilities/layout-break/break-after/) et [`break-inside-*`](/fr/utilities/layout-break/break-inside/).

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">Carte 1</article>
  <article class="break-inside-avoid">Carte 2</article>
</div>
```

### Réinitialiser les colonnes

`layout-col-1` restaure une seule colonne. Par exemple, appliquez-la avec un préfixe de point de rupture pour remplacer une classe à écran étroit.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- paragraphes -->
</div>
```

## Limites

- `layout-col-auto` définit `column-count: auto`. Sans une largeur de colonne (`column-width`, qui n'a pas d'utilité), le navigateur conserve le contenu dans une seule colonne.
- L'ordre de lecture s'efface de chaque colonne avant de passer à la suivante. Utilisez la grille pour les cartes qui doivent être lus sur les lignes.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Espacement des colonnes](/fr/utilities/layout-break/column-gap/)
- [Sauts à l’intérieur d’un élément](/fr/utilities/layout-break/break-inside/)
- [Les colonnes de modèle de grille](/fr/utilities/grid/grid-template-columns/)
