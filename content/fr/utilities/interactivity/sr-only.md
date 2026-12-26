---
title: "Contenu masqué visuellement"
description: "Masquer le texte visuellement tout en le gardant disponible pour les lecteurs d'écran, ou le restaurer pour le voir."
---

# Contenu masqué visuellement

`sr-only` cache un élément visuellement tout en le gardant dans l'arbre d'accessibilité afin que les lecteurs d'écran puissent le lire. `not-sr-only` restaure son affichage normal. Utilisez ces classes pour les étiquettes de boutons d'icônes, les titres de sections visuellement distinctes et les instructions pour les utilisateurs de lecteurs d'écran.

## Exemple

Le premier bouton affiche seulement. Sa fenêtre. Fermer le texte est visuellement caché avec `sr-only`. Le second bouton restaure le même texte avec `not-sr-only`.

:::example {id="utilities/interactivity/sr-only" label="sr-only et not-sr-only"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `sr-only` | `position: absolute !important; width: var(--sf-px) !important; height: var(--sf-px) !important; padding: 0 !important; margin: calc(-1 * var(--sf-px)) !important; overflow: hidden !important; clip-path: inset(50%) !important; white-space: nowrap !important; border-width: 0 !important` | — |
| `not-sr-only` | `position: static !important; width: auto !important; height: auto !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; clip-path: none !important; white-space: normal !important` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème ci-dessous. Un changement affecte chaque classe, composant et réglage de thème qui utilise le jeton. Définissez-le dans le thème du projet plutôt que sur un élément individuel. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-px` | `1px` |

## Utilisation

`sr-only` rétrécit l'élément à un pixel, clipse son contenu et le retire du flux pour qu'il ne prenne pas d'espace. L'élément reste dans l'ordre DOM et de lecture.

```html
<button type="button">
  <span aria-hidden="true">×</span>
  <span class="sr-only">Fermer la fenêtre</span>
</button>
```

`not-sr-only` inverse `sr-only` sur le même élément, y compris lorsqu'un modèle partagé applique `sr-only`.

| Tâche | Classe |
| :--- | :--- |
| Masquer le texte visuellement et le garder disponible pour les lecteurs d'écran | `sr-only` |
| Cacher le contenu de tout le monde | [`hidden`](/fr/utilities/layout/display/) ou l'attribut `hidden` |
| Garder le contenu visible mais le cacher des lecteurs d'écran | L'attribut `aria-hidden="true"` |

## Limites

- Cette famille n'a aucun préfixe de point de rupture ou d'état, y compris `focus:not-sr-only`. Utilisez une règle personnalisée `:focus` pour un lien.Skip to content.
- Évitez de cacher des éléments que les utilisateurs peuvent atteindre avec Tab. Focus passerait à un élément invisible.
- Une étiquette `sr-only` reste invisiblement cachée dans `sf-button`. Sa déclaration `position: absolute !important` a priorité sur la déclaration `position: relative` ordinaire dans `.sf-button > *`. L'étiquette nomme toujours le bouton pour les lecteurs d'écran. Si le bouton n'a pas d'étiquette de texte, lui donner un nom accessible avec `aria-label`.

## Voir aussi

- [Affichage](/fr/utilities/layout/display/)
- [Visibilité](/fr/utilities/layout/visibility/)
- [Focus](/fr/guide/size-and-type/focus/)
