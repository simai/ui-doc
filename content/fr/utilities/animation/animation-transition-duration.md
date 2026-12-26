---
title: "Durée de la transition"
description: "Définissez une transition rapide, normale ou lente entre les états d'élément."
---

# Durée de la transition

Les classes `duration-*` définissent `transition-duration` à l’aide de l’un des trois jetons de durée. Elles règlent la vitesse du changement au survol, à la prise de focus ou lorsqu’une classe change.

## Exemple

Survolez une piste ou placez-y le focus avec Tab. Les points parcourent la même distance. Seule la durée varie. Le libellé indique la classe appliquée au point.

:::example {id="utilities/animation/animation-transition-duration" label="Trois durées de transition"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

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
| `duration-fast` | `--sf-duration-fast` | 0,1 s |
| `duration-normal` | `--sf-duration-normal` | 0,3 s |
| `duration-slow` | `--sf-duration-slow` | 0,5 s |

Les transitions rapides s'écoulent et appuyez sur les commentaires. Utilisez la méthode normale pour les changements de couleur et d'ombre, ou lente pour les mouvements plus importants.

### Associer courbe d’accélération et délai

Sans classe `transition-*`, la transition porte sur toutes les propriétés, car `transition-property` vaut `all` par défaut. Ajoutez une courbe d’accélération et un délai avec `ease-*` et `delay-*` :

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">Lien</a>
```

### Durée des classes transition-*

Les classes [Propriétés de transition](/fr/utilities/animation/animation-transition-property/) définissent leur propre durée avec `--sf-duration-normal`. Pour le modifier, surchargez le jeton sur l'élément ou un ancêtre :

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## Limites

- Les classes `duration-*` et `transition-*` définissent la même propriété avec la même spécificité. Leur ordre dans la feuille de style détermine celle qui l’emporte. Redéfinissez le jeton sur l’élément comme dans l’exemple ci-dessus.
- Ces classes ne répondent pas à la préférence de mouvement réduit du système ( `prefers-reduced-motion` ).
- Cette famille ne propose aucun préfixe de largeur ni d’état.

## Voir aussi

- [Propriétés de transition](/fr/utilities/animation/animation-transition-property/)
- [Courbe d’accélération de la transition](/fr/utilities/animation/animation-transition-timing-function/)
- [Délai de transition](/fr/utilities/animation/animation-transition-delay/)
- [Durée de l'animation](/fr/utilities/animation/animation-duration/)
