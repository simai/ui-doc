---
title: "Lissage des caractères"
description: "Sélectionne la police griyscale ou system-default lissage sur macOS."
---

# Lissage des caractères

Ces classes contrôlent le lissage de police dans les navigateurs macOS. Utilisez `antialiased` pour le texte léger sur un fond sombre. Le lissage à l'échelle de gris le rend plus mince et plus net.

## Exemple

Le même texte lumineux apparaît sur un fond sombre dans les deux exemples. La différence est visible dans les navigateurs macOS. Sur d'autres systèmes, les exemples sont identiques.

:::example {id="utilities/typography/font-smoothing" label="antialisés et lissage"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | — |
| `smoothing` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

`antialiased` permet le lissage à l'échelle de gris. `smoothing` restaure le navigateur par défaut. Les enfants héritent du réglage, de sorte que vous pouvez l'appliquer à un conteneur comme un panneau sombre:

```html
<aside class="bg-surface-inverse color-on-surface-inverse antialiased">…</aside>
```

## Limites

- `-webkit-font-smoothing` et `-moz-osx-font-smoothing` ne fonctionnent que sur macOS. Les classes n'ont aucun effet sur Windows, Linux, iOS ou Android.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Graisse de la police](/fr/utilities/typography/font-weight/)
