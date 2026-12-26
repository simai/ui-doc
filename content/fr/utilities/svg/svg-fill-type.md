---
title: "Règle de remplissage"
description: "Définissez la règle de remplissage SVG pour les chemins nichés ou croisés."
---

# Règle de remplissage

`fill-nonzero` et `fill-evenodd` définissent `fill-rule`, qui indique au navigateur comment déterminer l'intérieur d'une forme. Utilisez `fill-evenodd` pour faire d'un chemin niché un trou.

## Exemple

### Règles

Un carré à l'intérieur d'un autre carré et une étoile à cinq points dessinée comme un chemin.

:::example {id="utilities/svg/svg-fill-rule" label="fill-nonzero et fill-evenodd"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `fill-nonzero` | `fill-rule: nonzero` | — |
| `fill-evenodd` | `fill-rule: evenodd` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Choisissez une règle

| Classe | Ce qui est rempli |
| :--- | :--- |
| `fill-nonzero` | Zones entourées par le chemin, en tenant compte de la direction du chemin (par défaut) |
| `fill-evenodd` | Zones entourées d'un nombre impar de chemins. Un chemin niché devient un trou. |

```html
<svg class="svg-4 fill-primary fill-evenodd" viewBox="0 0 120 120" aria-hidden="true">
  <path d="M10 10h100v100h-100z M40 40h40v40h-40z"/>
</svg>
```

La propriété est héritée. Appliquez la classe à `<svg>` pour affecter chaque forme à l'intérieur.

## Limites

- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Couleur de remplissage](/fr/utilities/svg/svg-fill-color/)
