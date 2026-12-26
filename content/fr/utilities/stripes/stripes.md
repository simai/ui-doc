---
title: "Rayures"
description: "Remplir un élément d'arrière-plan avec des lignes verticales, horizontales, de grilles ou diagonales fines."
---

# Rayures

Les classes `stripe-1` par `stripe-4` dessinent des lignes 1px sur l'arrière-plan de l'élément en rayures verticales, horizontales, une grille ou diagonale. Définissez la couleur avec les classes [couleur bande](/fr/utilities/stripes/stripes-color/) et l'espacement avec les classes [Taille des bandes](/fr/utilities/stripes/stripes-size/). Utilisez-les pour les fonds de place, zones de chute ou grilles de papier-graphe.

## Exemple

### Motifs

Chaque échantillon liste sa classe de motifs en dessous. La classe `stripe-size-4` définit l'espacement. La couleur est la valeur par défaut.

:::example {id="utilities/stripes/stripes" label="stripe-1 … stripe-4"}
:::

### Largeur de la fenêtre

Un préfixe de viewport applique la classe au point de rupture spécifié et au-dessus. Redimensionner l'aperçu : les rayures commencent verticalement, forment une grille à `md` et tournent en diagonale à `xl`.

:::example {id="utilities/stripes/stripes-responsive" label="Modèle de bande réactive"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `stripe-1` | `background-image: repeating-linear-gradient(90deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |
| `stripe-2` | `background-image: repeating-linear-gradient(0deg, var(--sf-stripe--color) 0 var(--sf-px), transparent var(--sf-px) var(--sf-stripe--size))` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:stripe-1`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-stripe--color` | `var(--sf-surface-state-select)` |
| `--sf-px` | `1px` |
| `--sf-stripe--size` | `var(--sf-space-1\/2)` |

## Utilisation

| Classe | Lignes |
| :--- | :--- |
| `stripe-1` | Vertical |
| `stripe-2` | horizontaux |
| `stripe-3` | Grille des lignes verticales et horizontales |
| `stripe-4` | Diagonale à 135° |

Couvrez une classe de motif avec une classe d'espacement. Sans espacement, les lignes se fusionnent dans un remplissage solide.

```html
<div class="stripe-3 stripe-size-4 stripe-surface-container-strong h-f0 radius-surface">
  Espace pour un graphique
</div>
```

Sans classe de couleur, les lignes utilisent `surface-inverse` : foncé dans le thème de la lumière et lumière dans le thème de la nuit.

## Limites

- L'intervalle de répétition par défaut est égal à la largeur de la ligne (1px). Sans classe `stripe-size-*`, l'élément est rempli avec la couleur de la bande.
- La classe définit `background-image`, remplaçant toute image de fond ou gradient sur le même élément. La couleur de fond reste visible entre les lignes.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Couleur des rayures](/fr/utilities/stripes/stripes-color/)
- [Taille des rayures](/fr/utilities/stripes/stripes-size/)
- [Motif d’arrière-plan](/fr/utilities/background/background-pattern/)
