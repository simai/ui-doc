---
title: "Ombre de la boîte"
description: "Appliquer l'ombre pour un élément de niveau d'élévation : plat, surélevé, superposé ou modal."
---

# Ombre de la boîte

Les classes `shadow-{level}` appliquent l’ombre de l’un des quatre niveaux : au niveau de la page, surélevé, superposé ou modal. Utilisez-les si vous avez seulement besoin d’une ombre. Pour un élément situé au-dessus de la page, ajoutez aussi le fond de surface correspondant, par exemple `bg-surface-popup shadow-overlay` (voir [Surfaces](/fr/guide/colour/surfaces/)).

## Exemple

### Quatre rôles de surface

Chaque échantillon énumère sa classe d'ombre en dessous. Changer le thème du site : dans le thème sombre l'ombre est plus courte et la couleur de la surface indique l'élévation.

:::example {id="utilities/shadows/element-shadow" label="shadow-flat … shadow-modal"}
:::

### Au survol

Avec `hover:`, l'ombre change sur le survol. Déplacez le pointeur sur la carte pour le voir monter.

:::example {id="utilities/shadows/element-shadow-hover" label="hover:shadow-raised"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `shadow-flat` | `--sf-place-shadow: 0 0 transparent; box-shadow: var(--sf-ring-shadow, var(--sf-shadow-flat))` | — |
| `shadow-raised` | `--sf-place-shadow: 0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-overlay` | `--sf-place-shadow: 0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |
| `shadow-modal` | `--sf-place-shadow: 0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color); box-shadow: var(--sf-ring-shadow, 0 0 transparent), var(--sf-place-shadow)` | — |

Pour les noms de classe et leurs remplacements, voir [Comment mettre à jour un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:shadow-flat`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-ring-shadow` | Définie par le thème |
| `--sf-shadow-flat` | `none` |
| `--sf-px` | `1px` |
| `--sf-a2` | `0.125rem` |
| `--sf-shadow-key-color` | `light-dark(var(--sf-black--alfa-16), var(--sf-black--alfa-28))` |
| `--sf-a8` | `0.5rem` |
| `--sf-shadow-ambient-color` | `light-dark(var(--sf-black--alfa-8), var(--sf-transparent))` |
| `--sf-a4` | `0.25rem` |
| `--sf-b6` | `1rem` |
| `--sf-c6` | `2rem` |

## Utilisation

| Classe | Niveau | Utilisation |
| :--- | :--- | :--- |
| `shadow-flat` | Plat | Enlever l'ombre et définir le bord avec une ligne `--sf-outline-variant` |
| `shadow-raised` | Élevé | Carte liée sur le survol, l'en-tête sur le défilement, la poignée ou la bannière |
| `shadow-overlay` | Surcharge | Menu, menu déroulant, popover, infobulles ou notification |
| `shadow-modal` | Modalité | Diamètre ou tiroir au-dessus d'un scrim |

Chaque classe dessine une ombre en utilisant deux couleurs thématiques : `--sf-shadow-key-color` pour l'ombre à clé courte et `--sf-shadow-ambient-color` pour l'ombre ambiante large. Offset et flou utilisent les étapes sur l'échelle de taille. Pour les valeurs et le placement des composants, voir [Surfaces et ombres](/fr/guide/colour/elevation/).

```html
<a class="block bg-surface-card radius-surface p-3 border border-outline-variant hover:shadow-raised transition" href="/catalog/">…</a>
```

## Limites

- Dans le thème sombre, il ne reste que la courte ombre de clé. Pour les panneaux surélevés, pairez `bg-surface-popup shadow-overlay` : la surface plus claire indique l'élévation dans le thème sombre.
- L'ombre et [bague](/fr/utilities/outline/ring/) ont tous deux défini `box-shadow`. Sur le même élément, la déclaration CSS plus tard gagne.
- Cette famille n'a pas de préfixes de largeur de la fenêtre.

## Voir aussi

- [Couleur de fond](/fr/utilities/background/background-color/)
- [Ombre portée](/fr/utilities/shadows/drop-shadow/)
- [Surfaces et ombres](/fr/guide/colour/elevation/)
