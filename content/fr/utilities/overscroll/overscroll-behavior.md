---
title: "Comportement en fin de défilement"
description: "Empêcher le défilement de passer d'une zone nichée à la page ou au parent lorsque la zone atteint son bord."
---

# Comportement en fin de défilement

Les classes `scroll-over-*` définissent `overscroll-behavior`, qui contrôle ce qui se passe lorsqu'un utilisateur continue de défiler après avoir atteint un bord. Utilisez-les dans les fenêtres modales, les panneaux latéraux, les chats et les déroulements pour garder la page derrière eux en place.

## Exemple

Faites défiler le bloc intérieur jusqu'à l'extrémité avec la roue ou votre doigt et continuez à défiler. Avec `scroll-over-auto`, le parent commence à défiler. Avec `contain` et `none`, le défilement s'arrête. Le bouton déplace le bloc intérieur directement vers l'extrémité. Les compteurs montrent les deux positions de défilement.

:::example {id="utilities/overscroll/overscroll-behavior" label="Chaîne de rouleaux"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choix d'une valeur

| Classe | Au bord |
| :--- | :--- |
| `scroll-over-auto` | Passes de défilement vers le parent, le navigateur par défaut |
| `scroll-over-contain` | Le défilement reste dans la zone. Le feedback de bord comme le bouncing ou le brilling reste visible. |
| `scroll-over-none` | Séjours de défilement dans la zone sans retour sur le bord |

`scroll-over-contain` est généralement suffisant. La page derrière la fenêtre reste en place et le navigateur conserve ses commentaires familiers.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- Contenu du panneau -->
</div>
```

### Un axe

`scroll-over-x-*` et `scroll-over-y-*` définissent le comportement uniquement sur l'axe horizontal ou vertical. Par exemple, cette bande horizontale empêche le défilement latéral de la page mais permet le défilement vertical de passer par:

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- cartes d'alimentation -->
</div>
```

`scroll-over-none` sur l'élément racine désactive le pull-to-refresh dans les navigateurs mobiles.

## Limites

- La classe s'applique uniquement aux éléments défilables. Sans `overflow-auto` ou `overflow-scroll`, il n'y a pas de défilement à contenir.
- Cette propriété permet aux scripts et aux liens d'ancrage de faire défiler la zone.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Comportement du défilement](/fr/utilities/overscroll/overscroll-behavior-smooth/)
- [Débordement](/fr/utilities/layout/overflow/)
