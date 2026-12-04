---
title: "Type d'animation"
description: "Faites apparaître un élément en fondu, éventuellement avec un glissement depuis un côté. Lancez l’animation une seule fois ou en boucle."
---

# Type d'animation

La classe `animation` fait apparaître l’élément en fondu lors de son affichage. Les classes de direction ajoutent un court glissement depuis la gauche, la droite ou le bas. `infinite` répète l’animation en boucle. Utilisez-les pour l’entrée d’une carte, d’une notification ou d’un autre bloc.

## Exemple

### Direction

Chaque exemple se répète pour rendre le mouvement visible. Le libellé indique la classe de direction.

:::example {id="utilities/animation/animation-type" label="Apparition en fondu et glissement depuis trois directions"}
:::

### Jouer une fois ou boucler

Sans `infinite`, l’animation s’exécute une fois à l’affichage de l’élément. Le bouton « Rejouer » retire puis réapplique `animation` à l’exemple de gauche.

:::example {id="utilities/animation/animation-type-repeat" label="Une seule lecture ou lecture en boucle"}
:::

### Lorsque l’élément entre dans la fenêtre

Avec `animation-on-view`, l’animation attend qu’au moins 15 % de l’élément soit visible et s’exécute une seule fois. Faites défiler la zone pour voir les cartes apparaître.

:::example {id="utilities/animation/animation-on-view" label="Animer à l’entrée dans la zone visible"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## Utilisation

### Classe de base et direction

`animation` définit le nom de l’animation, sa durée, sa courbe et son mode de remplissage. `animation-from-*` modifie uniquement le nom. Associez toujours la direction à la classe de base. Sans celle-ci, la durée est nulle et aucun mouvement n’est visible.

```html
<div class="animation">Apparition en fondu</div>
<div class="animation animation-from-bottom">Glissement depuis le bas</div>
```

L’élément apparaît progressivement tout en se déplaçant vers sa position finale. Le décalage reste faible : 10 px à `1rem = 16px` (jeton `--sf-b0`).

### Durée

La durée par défaut est `--sf-duration-normal` (0,3 s). Choisissez une autre classe [durée de l'animation](/fr/utilities/animation/animation-duration/) pour l'ajuster :

```html
<div class="animation animation-from-left animation-duration-slow">Lent</div>
```

### Répéter

`infinite` répète l’animation indéfiniment. Réservez cette classe aux indicateurs et aux démonstrations : un mouvement continu gêne la lecture du contenu.

```html
<div class="animation infinite">Répéter</div>
```

### Lorsque l’élément entre dans la fenêtre

Associez `animation-on-view` à `animation` et, si nécessaire, à une classe de direction. Le cœur du framework surveille ces éléments et lance l’animation dès que 15 % de leur surface est visible. Pour les très grands blocs, elle démarre dès qu’un bord apparaît. Elle ne se joue qu’une fois, même si l’utilisateur revient en arrière. Les blocs ajoutés plus tard attendent eux aussi d’entrer dans la zone visible.

```html
<div class="animation animation-from-bottom animation-on-view">Apparition au défilement</div>
```

Sans JavaScript, ou si le système demande de réduire les animations (`prefers-reduced-motion: reduce`), le bloc s’affiche immédiatement. Cette classe remplace `wow` des versions antérieures du framework.

### Démarrer plus tard

L’animation commence lorsqu’un élément portant la classe entre dans le document ou lorsque la classe est ajoutée à un élément existant. Pour faire apparaître un bloc après une action, ajoutez la classe par script. Pour rejouer l’animation, retirez puis réappliquez la classe.

## Limites

- Sans `animation-on-view`, l’animation s’exécute même hors de la zone visible. Un bloc situé plus bas dans la page peut terminer son entrée avant que l’utilisateur le voie.
- Les directions sont physiques. `animation-from-left` entre par la gauche même si le texte se lit de droite à gauche.
- Seule l’attente de visibilité avec `animation-on-view` respecte la préférence système de réduction des animations (`prefers-reduced-motion`). Utilisez `prefers-reduced-motion: reduce` dans la feuille de style du projet pour désactiver les mouvements accessoires.
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Durée de l'animation](/fr/utilities/animation/animation-duration/)
- [Propriétés de transition](/fr/utilities/animation/animation-transition-property/)
- [Translation](/fr/utilities/transform/transform-translate/)
