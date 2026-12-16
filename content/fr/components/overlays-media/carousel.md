---
title: "Carrousel"
description: "Affichez un élément à la fois avec des boutons de navigation, une pagination et une lecture automatique."
profile: reference
---

# Carrousel

:badge[sf-carousel]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

`sf-carousel` est l’ancien nom du [diaporama](/fr/components/overlays-media/slider/). Le Framework propose désormais un seul composant pour les diaporamas, `sf-slider`. Le carrousel reste disponible jusqu’au 1ᵉʳ janvier 2027. À son premier chargement, il ajoute une seule entrée à `SF.deprecations`. Utilisez le diaporama pour tout nouveau balisage.

## Exemple

:::example {id="components/carousel/overview" label="Carrousel"}
:::

## Balisage

Pour migrer du carrousel vers le diaporama, utilisez les équivalences suivantes.

| Précédent | Remplacement |
|:---|:---|
| `sf-carousel` | `sf-slider` |
| Boutons `sf-carousel-switch` | Flèches du diaporama |
| Pagination `sf-carousel-pagination` | Points de pagination et compteur du diaporama |
| Bouton `sf-carousel-rotation` | Lecture automatique du diaporama avec pause |
| `data-delay` | `data-autoplay-delay` (le diaporama accepte également l’ancien nom) |
| Hauteur définie par `--sf-carousel--block-size` | Rapport largeur/hauteur défini par `data-ratio` (`16/9`, `4/3`, `3/2`, `1/1` ou `21/9`). La diapositive remplit un cadre de ces proportions. |
| Aspect du bouton `sf-carousel-switch--media` | Flèches sur fond avec `sf-slider-arrows--plate` |
| Aspect de la pagination `sf-carousel-pagination--*` | Points sur fond avec `sf-slider-dots--plate` |

Les carrousels existants utilisent le moteur du diaporama, avec ses libellés, ses commandes au clavier et ses styles de flèches et de points.

## Accessibilité

Le carrousel reprend les fonctions d’accessibilité du diaporama : une région nommée, des numéros de diapositives comme « 2 sur 5 », un seul arrêt de tabulation pour tous les points et un bouton pour suspendre la lecture automatique. Voir [Accessibilité du diaporama](/fr/components/overlays-media/slider/#accessibilité).

## Classes

| Élément | Classes |
|:---|:---|
| Éléments | `sf-carousel-pagination`, `sf-carousel-pagination--big`, `sf-carousel-pagination--no-background`, `sf-carousel-pagination--primary`, `sf-carousel-pagination-item`, `sf-carousel-pagination-item--active`, `sf-carousel-rotation`, `sf-carousel-switch`, `sf-carousel-switch--big`, `sf-carousel-switch--media`, `sf-carousel-switch--primary` |

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-carousel`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-carousel--block-size` | `var(--sf-g3)` | `height`, `block-size` |
| `--sf-carousel-control--backdrop` | `blur(var(--sf-blur-large))` | `backdrop-filter` |
| `--sf-carousel-control--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-control--color` | `var(--sf-on-surface-media)` | `color` |
| `--sf-carousel-control--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-control--state` | Aucune valeur par défaut. Exemple de modificateur : `:root:not([data-sf-scheme]) :is(.sf-carousel-switch:not(.sf-carousel-switch--primary), .sf-carousel-rotation):hover` définit `var(--sf-scrim-control-state-hover)`. | `background-image` |
| `--sf-carousel-pagination--backdrop` | Aucune valeur par défaut. Exemple de modificateur : `.sf-carousel-pagination--primary` définit `none`. | `backdrop-filter` |
| `--sf-carousel-pagination--background-color` | `var(--sf-surface-media)` | `background-color` |
| `--sf-carousel-pagination--radius` | `var(--sf-radius-rounded)` | `border-radius` |
| `--sf-carousel-pagination-item--color` | `var(--sf-on-surface-media)` | `color` |

## Voir aussi

- [Moteur de défilement des diapositives](/fr/components/tools/swiper/)
- [Diaporama](/fr/components/overlays-media/slider/)
