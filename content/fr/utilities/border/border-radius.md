---
title: "Rayon des angles"
description: "Tourne tous les coins, un côté, ou un coin individuel utilisant l'échelle de rayon ou un rôle sémantique."
---

# Rayon des angles

Les classes `radius-*` définissent `border-radius` pour un élément entier, un côté ou un coin en utilisant l'échelle de rayon Framework. Utilisez-les pour surpasser un rayon de rôle d'éléments ou donner un bloc de page personnalisé les mêmes angles arrondis que les composants.

## Exemple

### Échelle

L'échelle va des coins carrés aux cercles. Chaque échantillon liste sa classe de rayon en dessous.

:::example {id="utilities/border/border-radius" label="Échelle de rayon"}
:::

### Rayons sémantiques

Les tours `radius-ui` contrôlent, tandis que les tours `radius-surface` bloquent. Un contrôle niché a un rayon plus petit que le bloc qui le contient.

:::example {id="utilities/border/border-radius-semantic" label="Radios et alias sémantiques"}
:::

### Côtés

Une classe latérale arronde les deux coins d'un côté et laisse les autres carrés.

:::example {id="utilities/border/border-radius-sides" label="Un côté rond"}
:::

### Coins

Une classe de coins tourne un seul coin. Le côté horizontal utilise une direction logique, donc le coin interagit les côtés dans l'écriture de droite à gauche.

:::example {id="utilities/border/border-radius-corners" label="Au premier carrefour"}
:::

### Largeur de la fenêtre

Un préfixe de viewport applique la classe au point de rupture spécifié et au-dessus. Redimensionner l'aperçu: la bande a des coins carrés sur des écrans étroits, des coins arrondis de `md` et une forme de pilule de `xl`.

:::example {id="utilities/border/border-radius-responsive" label="Rayon de réaction"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `radius-{value}` | `border-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-ui` | `border-radius: var(--sf-radius--ui)` | — |
| `radius-surface` | `border-radius: var(--sf-radius--surface)` | — |
| `radius-top-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-{value}` | `border-end-start-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value}); border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value}); border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-start-{value}` | `border-start-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-inline-end-{value}` | `border-start-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-start-{value}` | `border-end-start-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-bottom-inline-end-{value}` | `border-end-end-radius: var(--sf-radius-{value})` | `0`, `1/3`, `1/2`, `1`, `2`, `3`, `4`, `rounded` |
| `radius-top-ui` | `border-start-start-radius: var(--sf-radius--ui); border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-ui` | `border-end-start-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui); border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui); border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-start-ui` | `border-start-start-radius: var(--sf-radius--ui)` | — |
| `radius-top-inline-end-ui` | `border-start-end-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-start-ui` | `border-end-start-radius: var(--sf-radius--ui)` | — |
| `radius-bottom-inline-end-ui` | `border-end-end-radius: var(--sf-radius--ui)` | — |
| `radius-top-surface` | `border-start-start-radius: var(--sf-radius--surface); border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-surface` | `border-end-start-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface); border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface); border-end-end-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-start-surface` | `border-start-start-radius: var(--sf-radius--surface)` | — |
| `radius-top-inline-end-surface` | `border-start-end-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-start-surface` | `border-end-start-radius: var(--sf-radius--surface)` | — |
| `radius-bottom-inline-end-surface` | `border-end-end-radius: var(--sf-radius--surface)` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:radius-0`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-radius-0` | `var(--sf-a0)` |
| `--sf-radius-1/3` | `0.125rem; from breakpoint lg: var(--sf-a2)` |
| `--sf-radius-1/2` | `0.25rem; from breakpoint lg: var(--sf-a4)` |
| `--sf-radius-1` | `var(--sf-a8)` |
| `--sf-radius-2` | `var(--sf-b2); from breakpoint lg: var(--sf-b6)` |
| `--sf-radius-3` | `var(--sf-b6); from breakpoint lg: var(--sf-c2)` |
| `--sf-radius-4` | `var(--sf-c2); from breakpoint lg: var(--sf-c6)` |
| `--sf-radius--ui` | `var(--sf-radius-1\/2)` |
| `--sf-radius--surface` | `var(--sf-radius-1)` |
| `--sf-radius-square` | `0` |
| `--sf-radius-rounded` | `1000px` |

Échapper la barre oblique dans un nom de variable CSS: `var(--sf-radius-1\/3)`.

## Utilisation

### Échelle

Les quatre premières étapes ont la même valeur à chaque largeur de viewport. À partir de `radius-2`, les coins obtiennent arrondi à `lg` et au-dessus.

| Classe | Jeton | Sous `lg` | À partir de `lg` |
| :--- | :--- | ---: | ---: |
| `radius-0` | `--sf-radius-0` | 0 | 0 |
| `radius-1/3` | `--sf-radius-1\/3` | 2px | 2px |
| `radius-1/2` | `--sf-radius-1\/2` | 4px | 4px |
| `radius-1` | `--sf-radius-1` | 8px | 8px |
| `radius-2` | `--sf-radius-2` | 12px | 16px |
| `radius-3` | `--sf-radius-3` | 16px | 24px |
| `radius-4` | `--sf-radius-4` | 24px | 32px |
| `radius-rounded` | `--sf-radius-rounded` | 1000px | 1000px |

Ces valeurs supposent `1rem = 16px`. L'échelle utilise `rem`, donc les coins poussent avec la taille de la police racine.

### Rayons sémantiques

Choisissez ces classes par but. Chacune obtient sa valeur à partir de l'échelle de rayon.

| Classe | Jeton | Valeur | Utilisation |
| :--- | :--- | :--- | :--- |
| `radius-ui` | `--sf-radius--ui` | `radius-1/2` (4px) | Petite commande, comme un champ, un bouton ou une case à cocher |
| `radius-surface` | `--sf-radius--surface` | `radius-1` (8px) | Grand bloc comme une carte, un panneau ou un mode |

Un composant standard utilise déjà son rayon sémantique. Ajoutez une classe de rayon pour surpasser cette valeur pour un élément particulier.

```html
<section class="bg-surface-container p-3 radius-surface">
  <div class="bg-surface p-2 radius-ui">Bloc niché</div>
</section>
```

### Côtés et angles

Chaque étape d'échelle et le rayon sémantique ont des variantes latérales et monocoin. Les côtés horizontaux utilisent les noms logiques `inline-start` et `inline-end`, de sorte qu'ils changent les côtés dans l'écriture de droite à gauche.

| Modèle | Angles arrondis |
| :--- | :--- |
| `radius-top-{value}` | Les deux coins supérieurs |
| `radius-bottom-{value}` | Les deux coins inférieurs |
| `radius-inline-start-{value}` | Les deux coins au début de la ligne |
| `radius-inline-end-{value}` | Les deux coins à la fin de la ligne |
| `radius-top-inline-start-{value}` | Coin supérieur au début de la ligne |
| `radius-top-inline-end-{value}` | Coin supérieur à la fin de la ligne |
| `radius-bottom-inline-start-{value}` | Coin inférieur au début de la ligne |
| `radius-bottom-inline-end-{value}` | Coin inférieur à la fin de la ligne |

Tourne le haut de l'en-tête de la carte et le bas du pied de page pour correspondre aux coins de la carte :

```html
<div class="radius-top-surface">En-tête de carte</div>
<div class="radius-bottom-surface">Pied de carte</div>
```

### Autres noms

- `radius-square` est équivalent à `radius-0`.

Les classes `radius-round` et `radius-default` ont été supprimées. Remplacez `radius-round` par `radius-rounded`. Remplacez `radius-default` par `radius-surface` pour un bloc ou `radius-ui` pour un contrôle.

## Limites

- Les classes latérales et de coin utilisent des propriétés logiques telles que `border-start-start-radius`. Pour les navigateurs sans support, la version définit des coins physiques basés sur un attribut `dir="rtl"` ancestral.
- Les coins arrondis ne clipent pas le contenu. Si une image enfant ou un arrière-plan s'étend au-delà d'eux, ajoutez `overflow-hidden` à l'élément arrondi.
- Cette famille n'a pas de préfixes d'état. Le rayon reste le même au survol et le focus.

## Voir aussi

- [Épaisseur de bordure](/fr/utilities/border/border-width/)
- [Couleur de la bordure](/fr/utilities/border/border-color/)
- [Bordures](/fr/guide/size-and-type/borders-and-radii/#bordures)
