---
title: "Durée de l'animation"
description: "Réglez la durée d’une animation d’entrée à l’aide des jetons du thème : rapide, normale ou lente."
---

# Durée de l'animation

Les classes `animation-duration-*` règlent la durée d’une animation CSS avec l’un des trois jetons de durée. Associez-les à [`animation`](/fr/utilities/animation/animation-type/) pour accélérer ou ralentir une entrée.

## Exemple

L’entrée par la gauche se répète à trois vitesses. Chaque exemple indique sa classe de durée et utilise aussi `animation`, `animation-from-left` et `infinite`.

:::example {id="utilities/animation/animation-duration" label="Trois durées d'animation"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `animation-duration-fast` | `animation-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-normal` | `animation-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |
| `animation-duration-slow` | `animation-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): animation-duration: 0.01ms` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## Utilisation

### Choisissez une durée

| Classe | Jeton | Valeur |
| :--- | :--- | :--- |
| `animation-duration-fast` | `--sf-duration-fast` | 0,1 s |
| `animation-duration-normal` | `--sf-duration-normal` | 0,3 s |
| `animation-duration-slow` | `--sf-duration-slow` | 0,5 s |

`animation` utilise déjà `--sf-duration-normal`. Réservez `animation-duration-normal` au rétablissement de la durée normale après une surcharge. Une courte durée convient aux petits éléments, comme les infobulles et les icônes. Une durée plus longue convient aux grands blocs qui parcourent une distance plus importante.

```html
<div class="animation animation-from-bottom animation-duration-slow">
  Grand bloc
</div>
```

### Durée pour l’ensemble du projet

Les classes lisent les jetons de durée. Modifiez ces jetons dans le thème pour accélérer ou ralentir simultanément toutes les animations et transitions du projet.

## Limites

- Ces classes agissent sur les animations CSS (`animation-duration`). Pour les transitions au survol ou à la prise de focus, utilisez les classes de [durée de la transition](/fr/utilities/animation/animation-transition-duration/).
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Type d'animation](/fr/utilities/animation/animation-type/)
- [Durée de la transition](/fr/utilities/animation/animation-transition-duration/)
