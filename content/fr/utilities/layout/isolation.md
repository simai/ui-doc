---
title: "Contexte d’empilement"
description: "Crée un contexte d'empilement de sorte que les couleurs à l'intérieur de l'élément se mélangent indépendamment du fond extérieur."
---

# Contexte d’empilement

`isolate` définit `isolation: isolate`, créant un contexte d’empilement. Les descendants se mélangent et sont commandés le long de l'axe `z` dans ce contexte. Utilisez-le avec [`mix-blend-*`](/fr/utilities/filters/mix-blend-mode/) pour limiter le mélange à un groupe ou garder les valeurs descendantes `z-index` indépendamment des autres calques sur la page.

## Exemple

Les deux exemples placent un bloc `mix-blend-multiply` dans un groupe sur un fond coloré. Les étiquettes montrent la classe appliquée à chaque groupe. Sans un contexte d'empilage séparé, le bloc se mélange avec l'arrière-plan extérieur. Avec `isolate`, le mélange reste dans le groupe.

:::example {id="utilities/layout/isolation" label="isolation-auto et isolate"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `isolate` | `isolation: isolate` | — |
| `isolation-auto` | `isolation: auto` | — |
| `auto` | `isolation: auto` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:isolate`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Limiter le mélange

Appliquez `isolate` sur les couches de mélange. Les couches se mélangent tandis que le fond derrière le groupe conserve sa couleur originale.

```html
<div class="bg-primary color-on-primary p-3">
  <div class="isolate">
    <div class="mix-blend-multiply bg-tertiary p-2">Mélanges uniquement au sein du groupe</div>
  </div>
</div>
```

### Limiter la portée de z-index

À l'intérieur d'un élément avec `isolate`, les valeurs descendantes [`z-index`](/fr/utilities/layout/z-index/) sont comparées uniquement entre elles. Un calque à l'intérieur d'une carte isolée reste en dessous d'un en-tête de page positionné au-dessus de la carte, même si le calque a un `z-index` plus élevé.

### Restaurer le comportement par défaut

`isolation-auto` restaure la valeur par défaut. Par exemple, utilisez-la aux points de rupture sélectionnés :

```html
<div class="isolate md:isolation-auto"></div>
```

## Limites

- D'autres propriétés créent aussi des contextes de empilement, y compris `opacity` au-dessous de 1, `transform`, `filter` et `position` combiné avec `z-index`. Sur ces éléments, `isolation-auto` laisse le contexte de empilement en place.
- `auto` est un alias pour `isolation-auto`. Préférez `isolation-auto` pour rendre la propriété affectée claire.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Mode de fusion](/fr/utilities/filters/mix-blend-mode/)
- [Position sur l’axe Z](/fr/utilities/layout/z-index/)
