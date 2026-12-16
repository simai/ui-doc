---
title: "Espace réservé"
description: "Expliquez pourquoi une rubrique est vide, une recherche ne renvoie aucun résultat ou les données sont indisponibles."
profile: reference
---

# Espace réservé

:badge[sf-placeholder]{variant=outline scheme=on-surface size=1/2} :badge[1.2.0]{variant=outline scheme=on-surface size=1/2}

Un marqueur de place explique un état vide, comme aucune donnée, aucun résultat de recherche, ou une section sans entrées. En attendant des données, montrez un [squelette](/fr/components/feedback/skeleton/). Le [Composante intelligent à l'état vide](/fr/smart/feedback/empty-state/) peut afficher un état de traitement avec un indicateur de chargement ou un anneau de pourcentage dans le cercle d'icônes (`kind="processing"`, `value`). Il fournit également des raisons prédéfinies et des boutons d'action.

## Exemple

:::example {id="components/placeholder/basic" label="Section vide avec action"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimum. À l'intérieur de `sf-placeholder`, placez `sf-placeholder__visual` et `sf-placeholder__content`. À l'intérieur du contenu, mettre `sf-placeholder__header` avec `sf-placeholder__title` et `sf-placeholder__description`, suivi de `sf-placeholder__actions`.

- Le bloc, `sf-placeholder__content` et `sf-placeholder__title` sont requis. Le titre nomme l'état.
- Utilisez `sf-placeholder__description` pour expliquer la raison ou suggérer une étape suivante.
- `sf-placeholder__visual` contient une illustration ou une grande icône. C'est un enfant direct du bloc et ne rétrécit pas.
- Si l'utilisateur peut résoudre la situation, placez un bouton clairement étiqueté dans `sf-placeholder__actions`.
- Le composant fonctionne sans JavaScript.

## Variantes

### Mise en page

`sf-placeholder--column`, `sf-placeholder--row` • [référence des classes](#classes)

La mise en page par défaut de `sf-placeholder--column` centre l'illustration au-dessus du texte. Utilisez-la pour un état vide au milieu d'une section. Pour une large région comme l'espace au-dessus d'une table, utilisez `sf-placeholder--row` pour placer l'illustration à côté du texte et alignez le texte sur le début en ligne.

:::example {id="components/placeholder/overview" label="Dispositions des états vides"}
:::

### Vide, pas de résultats et états d'erreur

Dans une nouvelle section, utilisez le titre pour expliquer ce qui y est inscrit et un bouton principal pour créer la première entrée. Pour une recherche sans résultat, mentionnez la requête et fournissez un bouton pour la supprimer. Si les données ne sont pas chargées, utilisez une icône couleur erreur, expliquez pourquoi et offrez un bouton de re-essai.

:::example {id="components/placeholder/states" label="Section vide, aucun résultat de recherche et erreur de chargement"}
:::

## Accessibilité

- Utilisez un élément de en-tête (`h2` – `h4`) au niveau de la section. L'état vide apparaît donc dans la structure de en-tête de page.
- L'illustration est décorative. Donnez à l'icône `aria-hidden="true"` ou à l'image un `alt` vide.
- Si un état vide apparaît après une action utilisateur comme la recherche ou le filtrage, enveloppez le marqueur de place dans une région avec `role="status"` pour l'annoncer.
- Étiqueter le bouton avec l'action, tel que.Create project..Une étiquette d'état comme.Empty. ne décrit pas l'action.

## Classes

| Rôle | Classes |
|:---|:---|
| Bloc | `sf-placeholder` |
| Éléments | `sf-placeholder__actions`, `sf-placeholder__content`, `sf-placeholder__description`, `sf-placeholder__header`, `sf-placeholder__title`, `sf-placeholder__visual` |
| Modificateurs | `sf-placeholder--column`, `sf-placeholder--row` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

Les différentes parties du composant lisent ces variables internes, que les modificateurs définissent. Le tableau indique leur effet sur l’apparence. Leurs noms et leur fonctionnement peuvent changer. Pour personnaliser le projet, utilisez les jetons partagés. Pour modifier plus en profondeur un composant Smart, adaptez son gabarit (voir [Variables du composant](/fr/guide/components/what-is/#variables-du-composant)). Les valeurs par défaut proviennent de la règle de base (`.sf-placeholder`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Ensembles |
|:---|:---|:---|
| `--sf-placeholder--background-color` | `var(--sf-transparent)` | `background-color` |
| `--sf-placeholder--color` | `var(--sf-on-surface)` | `color` |
| `--sf-placeholder--description-color` | `var(--sf-on-surface-variant)` | `color` |
| `--sf-placeholder--description-height` | `var(--sf-text--height)` | `line-height` |
| `--sf-placeholder--description-size` | `var(--sf-text--size)` | `font-size` |
| `--sf-placeholder--gap` | `var(--sf-space-1)` | `gap` |
| `--sf-placeholder--title-height` | `var(--sf-heading-4--height)` | `line-height` |
| `--sf-placeholder--title-size` | `var(--sf-heading-4--size)` | `font-size` |
| `--sf-placeholder-actions--gap` | `var(--sf-gap--actions)` | `gap` |
| `--sf-placeholder-content--gap` | `var(--sf-placeholder-right--gap, var(--sf-space-1))` | `gap` |
| `--sf-placeholder-header--gap` | `var(--sf-placeholder-top--gap, var(--sf-space-1/3))` | `gap` |

## Voir aussi

- [Squelette de chargement](/fr/components/feedback/skeleton/)
- [Icône mise en avant](/fr/components/content/featured-icon/)
