---
title: "Animations et transitions"
description: "Réglez la durée et la courbe des transitions et des animations pour tout le projet ou pour un bloc précis."
---

# Animations et transitions

SIMAI Framework définit trois durées et quatre courbes d'assouplissement sur `:root`. Composants et classes d'utilité lisent ces variables, afin que vous puissiez ajuster le mouvement en un seul endroit.

## Quand l'utiliser

Utilisez ces variables pour ajouter une transition en douceur, ajustez la vitesse de mouvement sur une interface, ou donnez à un composant personnalisé le même assouplissement qu'un composant de framework.

## Variables

| Variable | Valeur | Utilisation |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | Bref feedback tel qu'un changement de couleur du survol |
| `--sf-duration-normal` | `0.3s` | Durée par défaut pour les classes de transition |
| `--sf-duration-slow` | `0.5s` | Mouvements ou changements plus longs sur une grande surface |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | Faciliter la classe `animation` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | Mouvement à l'intérieur de la page, utilisé par les classes de transition |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | Entrée avec un démarrage rapide et un arrêt doux |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | Sortie rapide sans délai |

Les courbes d'entrée et de sortie utilisent différentes courbes. Une superposition qui sort le long de sa courbe d'entrée peut se sentir plus lente que sa durée ne le suggère.

## Activer une transition

Les propriétés changent immédiatement par défaut. Ajoutez une classe pour activer le mouvement :

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform`, et autres [Catégories de biens de transition](/fr/utilities/animation/animation-transition-property/) utilisent `--sf-duration-normal` et `--sf-ease-move`.
- `duration-fast`, `duration-normal`, et `duration-slow` sélectionner une variable de durée. Sans une classe de propriétés de transition, la transition s'applique à toutes les propriétés. La combinaison d'une classe de durée avec une classe `transition-*` fait que la durée dépend de l'ordre de la feuille de style, puisque les deux la définissent.
- `animation` démarre un fade-in en utilisant `--sf-duration-normal` et `--sf-animation`. Utilisez `animation-duration-fast`, `animation-duration-normal`, ou `animation-duration-slow` pour changer sa durée.

Les composants qui entrent et quittent l'écran, tels que les notifications et les tiroirs, lisent directement `--sf-ease-enter` et `--sf-ease-exit`. Utilisez ces variables dans votre propre CSS. Il n'y a pas de classes d'utilité correspondantes.

Pour honorer la préférence du système en mouvement réduit, ajoutez une règle de projet comme indiqué ci-dessous. Core maintient le mouvement activé par défaut.

## Exemple

Passez sur chaque échantillon pour comparer les durées des transitions de couleur.

:::example {id="guide/fundamentals/motion" label="Durée"}
:::

Utilisez les mêmes variables pour une transition dans votre propre CSS :

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

Surpasser une variable globalement ou à l'intérieur d'un bloc. Cet exemple ralentit les transitions à l'intérieur du bloc qui utilisent `--sf-duration-normal` :

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

Pour suivre la préférence du système en mode de mouvement réduit :

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
