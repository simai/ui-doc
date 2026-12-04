---
title: "Pastille d’état"
description: "Utilisez un point coloré pour montrer la disponibilité, l'activité ou un résultat."
profile: reference
---

# Pastille d’état

:badge[sf-dot]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Un point d'état utilise la couleur pour indiquer si une personne ou un service est disponible, le travail est en cours ou une opération a terminé avec un résultat particulier. Utilisez-le dans les lignes de liste ou d'autres endroits où un texte [badge](/fr/components/feedback/badges/) prendrait trop d'espace.

## Exemple

:::example {id="components/dot/basic" label="Point à côté d'une étiquette"}
:::

## Balisage

L'exemple ci-dessus montre le markup minimum : un bloc `sf-dot` contenant un `sf-dot-item`.

- `sf-dot` est un conteneur en ligne de taille au cercle, sans espacement intérieur extérieur. Réglez la taille, le statut et la forme de ce conteneur.
- Placez l'étiquette dans `sf-dot` après `sf-dot-item`. L'écart d'étiquette en ligne est de 12 px, ou 8 px dans une région compacte ou sur un téléphone. Masquer `sf-dot-item` des lecteurs d'écran afin qu'ils lisent l'étiquette.
- `sf-dot-item` dessine le point. Sans lui, le bloc est vide.
- Sans classe d'état, le point utilise la couleur primaire. L'étape de taille par défaut est `1`.

## Variantes

### État

`sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, `sf-dot--error` • [référence des classes](#classes)

Définissez la couleur du point avec `sf-dot--info`, `sf-dot--success`, `sf-dot--warning`, ou `sf-dot--error`. Utilisez `sf-dot--neutral` pour aucun état. Choisissez une classe qui décrit l'état réel de l'élément. Sans un modificateur, le point utilise la couleur du thème primaire (`sf-dot--primary`). Dans le thème par défaut, c'est le même bleu que `info`, alors utilisez `info` pour indiquer l'état.

:::example {id="components/dot/tones" label="Statuts des points"}
:::

### Taille

`sf-dot--size-1/4`, `sf-dot--size-1/3`, `sf-dot--size-1/2`, `sf-dot--size-1`, `sf-dot--size-2`, `sf-dot--size-3` • [référence des classes](#classes)

Six pas de taille contrôlent le diamètre. Correspondre à l'étape du texte adjacent. Un point de couleur est toujours au moins 6 px de large.

| Étape de taille | `1/4` | `1/3` | `1/2` | `1` | `2` | `3` |
|:---|:---|:---|:---|:---|:---|:---|
| Diamètre, px | 6 | 6 | 6 | 8 | 12 | 16 |

:::example {id="components/dot/overview" label="Taille des points"}
:::

### Forme

`sf-dot--ring`, `sf-dot--hollow` • [référence des classes](#classes)

La forme renforce l’indication de couleur. Par défaut, le point plein signale que l’élément est prêt ou activé, ou indique un état général. Pour l’élément courant, utilisez `sf-dot--ring` : un point entouré d’un anneau de même couleur, séparé par un espace qui laisse apparaître le fond. Utilisez `sf-dot--hollow` pour une étape à venir ou un état d’absence. Cette variante dessine un anneau vide du même diamètre. Sans couleur d’état, il reste gris.

:::example {id="components/dot/forms" label="Trois formes de points"}
:::

## Accessibilité

- La couleur seule est insuffisante. Ajoutez une étiquette visible à côté du point et marquez le point décoratif avec `aria-hidden="true"`.
- Sans étiquette visible, donnez le bloc `role="img"` et un nom accessible via `aria-label`. Masquer `sf-dot-item` avec `aria-hidden="true"`.
- En mode couleurs forcées, le point utilise la couleur du texte du système et un contour contrastant.

:::example {id="components/dot/label" label="Points avec noms accessibles"}
:::

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-dot` |
| Éléments | `sf-dot-item` |
| Modificateurs | `sf-dot--error`, `sf-dot--hollow`, `sf-dot--info`, `sf-dot--neutral`, `sf-dot--primary`, `sf-dot--ring`, `sf-dot--success`, `sf-dot--tertiary`, `sf-dot--warning` |
| Tailles | `sf-dot--size-1`, `sf-dot--size-1/2`, `sf-dot--size-1/3`, `sf-dot--size-1/4`, `sf-dot--size-2`, `sf-dot--size-3` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-dot`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-dot-item--background-color` | `var(--sf-primary)` | `box-shadow`, `background-color` |
| `--sf-dot-item--border-radius` | Désactiver. Les modificateurs le définissent, par exemple `.sf-dot .sf-dot-item` : `var(--sf-radius-circle)` | `border-radius` |
| `--sf-dot-item--ring` | `var(--sf-a2)` | `box-shadow`, `gap`, `outline`, `outline-offset` |
| `--sf-dot-item--size` | `var(--sf-a8)` | `height`, `block-size`, `width`, `inline-size` |

## Voir aussi

- [Badges](/fr/components/feedback/badges/)
