---
title: "Événements du pointeur"
description: "Laisser passer les événements de souris et de toucher par un élément ou restaurer sa réponse au pointeur."
---

# Événements du pointeur

`pointer-events-none` et `pointer-events-auto` ensemble `pointer-events`. Un élément passe soit par les clics, passe, passe et touche à l'élément ci-dessous ou reçoit ces événements lui-même. Utilisez ces classes pour les couches décoratives sur les boutons et liens.

## Exemple

Chaque bouton a une superposition translucide. Passez-la sur le fond. Le calque avec `pointer-events-none` permet au pointeur d'atteindre le bouton. Celui avec `pointer-events-auto` l'intercepte.

:::example {id="utilities/forms/pointer-events" label="Surcharger au-dessus d'un bouton"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `pointer-events-none` | `pointer-events: none` | — |
| `pointer-events-auto` | `pointer-events: auto` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : pas de variantes de viewport. Variantes d'état : pas.

Ces classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Laisser passer les événements pointeurs à travers des couches décoratives comme des dégradés, des points forts et des bordures, de sorte que les liens et boutons ci-dessous fonctionnent toujours:

```html
<div class="relative">
  <a href="/catalog/">Catalogue</a>
  <div class="absolute inset-0 pointer-events-none bg-primary-container-strong"></div>
</div>
```

`pointer-events-none` est hérité. Appliquez `pointer-events-auto` à un descendant pour laisser cet élément recevoir à nouveau des événements de pointeur.

Le nom de classe correspond à la propriété CSS: `pointer-events-*`. Les anciens noms `pointer-event-none` et `pointer-event-auto` fonctionnent jusqu'en 2027-01-01.

## Limites

- L'élément reste accessible au clavier avec Tab et Enter. Utilisez `disabled` pour un bouton désactivé ou `inert` pour un bloc.
- Un élément avec `pointer-events-none` perd également ses styles `hover:` et son curseur `cursor-*`.
- Cette famille n'a pas de point de rupture ou de préfixes d'état.

## Voir aussi

- [Pointeur de souris](/fr/utilities/interactivity/cursor/)
- [Gestes tactiles](/fr/utilities/interactivity/touch-action/)
- [Opacité](/fr/utilities/filters/opacity/)
