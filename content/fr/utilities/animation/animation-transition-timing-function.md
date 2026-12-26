---
title: "Courbe d’accélération de la transition"
description: "Contrôler la vitesse d'une transition : vitesse constante, accélération, décélération, ou les deux."
---

# Courbe d’accélération de la transition

Les classes `ease-*` définissent `transition-timing-function`, la propriété qui règle l’évolution d’une valeur dans le temps. Choisissez un départ progressif, un arrêt progressif ou une vitesse constante.

## Exemple

Survolez une piste ou placez-y le focus avec Tab. Chaque point se déplace pendant 0,5 s (`duration-slow`). Son libellé indique la classe de courbe utilisée.

:::example {id="utilities/animation/animation-transition-timing-function" label="Quatre courbes de transition"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `ease-enter` | `transition-timing-function: var(--sf-ease-enter)` | — |
| `ease-exit` | `transition-timing-function: var(--sf-ease-exit)` | — |
| `ease-move` | `transition-timing-function: var(--sf-ease-move)` | — |
| `ease-linear` | `transition-timing-function: linear` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` |

## Utilisation

### Choisir une courbe d’accélération

| Classe | Quand l'utiliser |
| :--- | :--- |
| `ease-linear` | Vitesse constante pour les indicateurs de progression ou de rotation |
| `ease-in` | Élément sortant : accélération sans ralentissement final |
| `ease-out` | Élément entrant : départ rapide et arrêt progressif |
| `ease-in-out` | Déplacement sur la page : accélération, puis décélération |

```html
<div class="duration-normal ease-out hover:shadow-overlay">Carte</div>
```

### Courbes du thème

Les classes `transition-*` et `animation` utilisent les courbes du thème `--sf-ease-move` et `--sf-animation`. Le thème fournit aussi `--sf-ease-enter` pour les entrées et `--sf-ease-exit` pour les sorties. Ces deux jetons peuvent servir dans les règles CSS de votre projet. Ils n’ont pas de classe utilitaire dédiée ici.

```css
.my-drawer {
  transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
```

## Limites

- `ease-*` et `transition-*` définissent la même propriété avec la même spécificité. L’ordre dans la feuille de style détermine le résultat. Appliquez-les sur des éléments distincts.
- La fonction de timing s'applique uniquement aux transitions. Elle ne change pas l'animation CSS sur `animation`.
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Durée de la transition](/fr/utilities/animation/animation-transition-duration/)
- [Délai de transition](/fr/utilities/animation/animation-transition-delay/)
- [Propriétés de transition](/fr/utilities/animation/animation-transition-property/)
