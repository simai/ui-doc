---
title: "Limitation du nombre de lignes"
description: "Limite le texte à un nombre de lignes spécifié et ajoute une ellipse à la fin de la dernière ligne."
---

# Limitation du nombre de lignes

Les classes `line-clamp-*` montrent de une à six lignes, cachent le reste et ajoutent une ellipse. Utilisez-les pour des descriptions dans des cartes ou des listes avec des éléments de hauteur égale.

## Exemple

Le même texte apparaît avec des limites de ligne différentes. `line-clamp-none` supprime la limite.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Appliquez la classe au bloc contenant le texte. Pour une seule ligne, vous pouvez également utiliser `truncate`, qui préserve la valeur `display` de l'élément.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">Nom du produit qui pourrait ne pas correspondre à deux lignes</h3>
  <p class="line-clamp-3 color-on-surface-variant">Description du produit...</p>
</article>
```

## Limites

- La classe remplace `display` de l'élément avec `display: -webkit-box`. Enroulez le texte lors de son utilisation dans un conteneur flexible ou grid.
- `line-clamp-none` définit `display: block` indépendamment de la valeur originale de l'élément.
- Le texte caché reste dans le balisage et reste disponible pour les lecteurs de recherche et d'écran dans la page. Fournissez un lien ou une section extensible pour que les lecteurs puissent voir le texte complet.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Débordement de texte](/fr/utilities/typography/text-overflow/)
- [Retour à la ligne](/fr/utilities/typography/text-wrap/)
