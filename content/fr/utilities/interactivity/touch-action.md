---
title: "Gestes tactiles"
description: "Choisissez les gestes tactiles des poignées du navigateur, y compris le défilement sur l'un ou l'autre axe et le zoom."
---

# Gestes tactiles

Les classes `touch-*` définissent `touch-action` pour préciser les gestes que le navigateur s'occupe lui-même, tels que le défilement horizontal, le défilement vertical ou le zoom de pinch. Les scripts de page reçoivent les gestes restants. Utilisez ces classes pour les cartes, les carousels, les zones de dessin et les curseurs.

## Exemple

Faites glisser la zone dans des directions différentes sur un écran tactile ou en mode d'émulation tactile dans les outils de développeur. Ces classes n'affectent pas la souris.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Gestures gérées par le navigateur |
| :--- | :--- |
| `touch-auto` | Tous les gestes |
| `touch-none` | Aucun. Le script reçoit tous les gestes. |
| `touch-pan-x` | Déroulement horizontal |
| `touch-pan-y` | Déroulement vertical |
| `touch-pan-left`, `touch-pan-right` | Dessin qui commence à gauche ou à droite |
| `touch-pan-up`, `touch-pan-down` | Déroulement qui commence vers le haut ou vers le bas |
| `touch-pinch-zoom` | Zoom des pins |
| `touch-manipulation` | Zoom de glissement et de pincement, sans double-tap zoom |

Carousel horizontal avec défilement vertical de la page :

```html
<div class="touch-pan-y">...les glissements avancés par le script...</div>
```

Carte ou zone de dessin où un script gère chaque geste :

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` supprime le délai utilisé par le navigateur pour détecter un double tap.

## Limites

- L'application de `touch-none` sur un grand bloc empêche les utilisateurs de faire défiler ou zoomer la page tout en touchant ce bloc.
- Le support du navigateur varie pour `pan-left`, `pan-right`, `pan-up`, `pan-down` et `pinch-zoom`. Test sur vos appareils cibles.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Événements du pointeur](/fr/utilities/forms/pointer-events/)
- [Comportement en fin de défilement](/fr/utilities/overscroll/overscroll-behavior/)
