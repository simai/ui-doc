---
title: "Élévation"
description: "Les classes d'élévation sont retirées le 2027-01-01. Remplacez chacune par un fond de surface et son ombre."
---

# Élévation

SIMAI Framework abandonnera `elevation-{n}` après le **1ᵉʳ janvier 2027**. Remplacez chaque ancienne classe par le fond de surface et l’ombre de son niveau. Utilisez par exemple `bg-surface-popup shadow-overlay` à la place de `elevation-2` ou `elevation-3`. Jusqu’à cette date, l’ancienne classe donne le même résultat que la paire. Utilisez les deux classes dans le nouveau balisage.

L'élévation décrit où se trouve un élément : plat sur la page, surélevé, superposé ou modal. La surface de niveau. La couleur du texte secondaire est aussi définie. Utilisez une paire de surface et d'ombre pour les panneaux, menus, modals et autres couches au-dessus du contenu.

## Exemple

### Surfaces

Chaque panneau liste sa paire de classes en dessous. Changez le thème du site : l'ombre indique l'élévation du thème de la lumière et les surfaces progressivement plus claires l'indiquent dans le thème sombre.

:::example {id="utilities/shadows/elevation" label="Quatre rôles de surface"}
:::

### Ombre sans surface

Comparer `shadow-overlay` sur la surface de la page avec `bg-surface-popup shadow-overlay`. Les panneaux ressemblent dans le thème de la lumière. Dans le thème sombre, le panneau avec seulement une ombre se fond.

:::example {id="utilities/shadows/elevation-compare" label="Ombre seule et ombre avec une surface"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `elevation-1` | `background-color: var(--sf-surface-card); box-shadow: var(--sf-shadow-raised); --sf-on-surface-variant: var(--sf-on-surface-card-variant)` | — |
| `elevation-2` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-3` | `background-color: var(--sf-surface-popup); box-shadow: var(--sf-shadow-overlay); --sf-on-surface-variant: var(--sf-on-surface-popup-variant)` | — |
| `elevation-4` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-5` | `background-color: var(--sf-surface-popup-nested); box-shadow: var(--sf-shadow-modal); --sf-on-surface-variant: var(--sf-on-surface-popup-nested-variant)` | — |
| `elevation-0` | `background-color: var(--sf-surface-page); box-shadow: var(--sf-shadow-flat)` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-surface-card` | `light-dark(var(--sf-surface-page), var(--sf-surface-2))` |
| `--sf-shadow-raised` | `0 var(--sf-px) var(--sf-a2) var(--sf-shadow-key-color), 0 var(--sf-a2) var(--sf-a8) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-card-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-70))` |
| `--sf-surface-popup` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-overlay` | `0 var(--sf-a2) var(--sf-a4) var(--sf-shadow-key-color), 0 var(--sf-a8) var(--sf-b6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-popup-nested` | `light-dark(var(--sf-surface-page), var(--sf-surface-4))` |
| `--sf-shadow-modal` | `0 var(--sf-a4) var(--sf-a8) var(--sf-shadow-key-color), 0 var(--sf-b6) var(--sf-c6) var(--sf-shadow-ambient-color)` |
| `--sf-on-surface-popup-nested-variant` | `light-dark(var(--sf-neutral-40), var(--sf-neutral-80))` |
| `--sf-surface-page` | `light-dark(var(--sf-white), var(--sf-neutral-5))` |
| `--sf-shadow-flat` | `none` |

## Utilisation

### Choisir un utilitaire

| Niveau | Classes | Surface | Ombre | Utilisation |
| :--- | :--- | :--- | :--- | :--- |
| Plat | `bg-surface-page shadow-flat` | `--sf-surface-page` | `--sf-shadow-flat` | Retourner un élément au niveau de la page |
| Élevé | `bg-surface-card shadow-raised` | `--sf-surface-card` | `--sf-shadow-raised` | Élément élevé dans le débit |
| Surcharge | `bg-surface-popup shadow-overlay` | `--sf-surface-popup` | `--sf-shadow-overlay` | Menu, menu déroulant, popover ou infobulles |
| Modalité | `bg-surface-popup-nested shadow-modal` | `--sf-surface-popup-nested` | `--sf-shadow-modal` | Diamètre ou tiroir au-dessus d'un scrim |

La surface définit `--sf-on-surface-variant` pour garder le texte secondaire lisible sur un panneau surélevé. À l'intérieur d'un bloc coloré, `bg-surface-*` restaure les rôles thématiques pour les éléments sur cette surface. L'ancienne classe `elevation-{n}` ne les restaure pas. Pour le niveau de chaque composant, voir [Surfaces et ombres](/fr/guide/colour/elevation/#emplacement-des-composants).

```html
<!-- avant -->
<div class="elevation-2 radius-surface p-2">Menu</div>
<!-- après -->
<div class="bg-surface-popup shadow-overlay radius-surface p-2">Menu</div>
```

Les anciennes appellations fonctionnent jusqu'en 2027-01-01. Les classes `elevation-{n}` rendent ces paires : `0` utilise `bg-surface-page shadow-flat`, `1` utilise `bg-surface-card shadow-raised`, `2` et `3` utilisent `bg-surface-popup shadow-overlay` et `4` et `5` utilisent `bg-surface-popup-nested shadow-modal`. Utilisez la paire dans un nouveau balisage. Voir le tableau de migration dans [Comment mettre à jour un projet](/fr/guide/connection/updating/#nouveaux-noms-des-ombres). L'entrée changelog est `utility-c20-elevation-former`.

### Élévation dans le CSS personnalisé

Utilisez la surface et l'ombre ensemble pour chaque niveau. Une ombre seule ne montre pas l'élévation dans le thème obscur.

```css
.project-panel {
  background: var(--sf-surface-popup);
  --sf-on-surface-variant: var(--sf-on-surface-popup-variant);
  box-shadow: var(--sf-shadow-overlay);
}
```

### Personnalisation du thème

Personnalisez les variables de niveau ou les deux couleurs de l'ombre sans changer de composants. Par exemple, retirez l'ombre de recouvrement dans le thème sombre, où la surface indique déjà le niveau :

```css
@layer project {
  .theme-dark {
    --sf-shadow-overlay: none;
  }
}
```

## Limites

- Les classes `elevation-{n}` sont retirées après 2027-01-01 ( `utility-c20-elevation-former` ). L'outil `sf-upgrade` les identifie et suggère la paire. Remplacez-les manuellement parce que chaque remplacement prend deux classes.
- La paire définit `background-color` et `box-shadow`. D'autres classes de couleur ou d'ombres sur le même élément rivalisent avec ces déclarations.

## Voir aussi

- [Ombre de la boîte](/fr/utilities/shadows/element-shadow/)
- [Surfaces et ombres](/fr/guide/colour/elevation/)
- [Couleur de fond](/fr/utilities/background/background-color/)
- [Bordures](/fr/guide/size-and-type/borders-and-radii/#bordures)
