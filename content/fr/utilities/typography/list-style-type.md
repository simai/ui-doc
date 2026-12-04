---
title: "Type de marqueur de liste"
description: "Affiche une balle ou un numéro comme marqueur de liste, ou la retire."
---

# Type de marqueur de liste

Utilisez `list-disc` pour les balles, `list-decimal` pour les numéros ou `list-none` pour cacher le marqueur. Utilisez `list-none` pour les listes de menus, balises ou cartes.

## Exemple

La classe change le marqueur indépendamment de l'étiquette. L'exemple montre un `ol` avec des balles et un `ul` avec des numéros.

:::example {id="utilities/typography/list-style-type" label="list-disc, list-decimal, list-none"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `list-none` | `list-style-type: none` | — |
| `list-disc` | `list-style-type: disc` | — |
| `list-decimal` | `list-style-type: decimal` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

Choisissez la balise pour son sens. Utilisez `ol` lorsque la commande compte et `ul` autrement. La classe change seulement l'apparence du marqueur.

```html
<ul class="list-none p-0 flex gap-2">
  <li>Sommaire</li>
  <li>Catalogue</li>
</ul>
```

`list-none` conserve la marge intérieure réservé au marqueur. Retirer avec `p-0`.

## Limites

- Safari avec VoiceOver n'annonce pas une liste avec `list-style-type: none` comme liste. Ajoutez `role="list"` à la `ul` ou `ol` si cette annonce compte.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Position du marqueur de liste](/fr/utilities/typography/list-style-position/)
