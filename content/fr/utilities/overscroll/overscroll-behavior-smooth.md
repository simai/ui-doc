---
title: "Comportement du défilement"
description: "Activez ou désactivez le défilement fluide pour les liens d’ancrage et les déplacements déclenchés par un script."
---

# Comportement du défilement

`scroll-smooth` et `scroll-auto` définissent `scroll-behavior`. Cette propriété détermine si la navigation vers une ancre ou un déplacement par script est progressif ou immédiat. Les styles de base du framework activent le défilement fluide sur chaque élément. Utilisez `scroll-auto` pour le désactiver.

## Exemple

Cliquez sur « Descendre à 75 % » dans chaque zone. Le script parcourt la même distance dans les deux zones. Le compteur indique la durée du déplacement.

:::example {id="utilities/overscroll/overscroll-behavior-smooth" label="Défilement instantané et défilement fluide"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `scroll-smooth` | `scroll-behavior: smooth` | — |
| `scroll-auto` | `scroll-behavior: auto` | — |

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Quand désactiver le défilement fluide

Le défilement fluide aide le lecteur à suivre le déplacement entre un lien du sommaire et la section visée. Le déplacement instantané convient aux zones souvent repositionnées par un script, comme une discussion qui affiche toujours le dernier message, un journal ou un long tableau avec des liens vers certaines lignes.

```html
<div class="max-h-f4 overflow-auto scroll-auto">
  <!-- fil que le script maintient en bas de la zone de défilement -->
</div>
```

### Toute la page

Pour les liens d'ancrage dans une page, appliquez la classe à l'élément racine :

```html
<html class="scroll-auto">
```

`scroll-smooth` rétablit le défilement fluide lorsqu’une règle précédente l’a désactivé.

## Limites

- La classe ne modifie pas le défilement à la molette, au clavier ou par un geste tactile. Sa fluidité dépend du navigateur et du système d’exploitation.
- Si un script spécifie `behavior` dans `scrollTo` ou `scrollIntoView`, ce paramètre a priorité sur la classe.
- Le framework ne désactive pas automatiquement le défilement fluide lorsque le système demande de réduire les animations (`prefers-reduced-motion`). Pour ces utilisateurs, appliquez `scroll-behavior: auto` dans la requête média `prefers-reduced-motion: reduce` du projet.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Comportement en fin de défilement](/fr/utilities/overscroll/overscroll-behavior/)
- [Marge de défilement](/fr/utilities/overscroll/scroll-margin/)
