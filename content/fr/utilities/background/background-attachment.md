---
title: "Défilement de l’arrière-plan"
description: "Choisissez comment une image d'arrière-plan se déplace lorsque la page ou son élément défile."
---

# Défilement de l’arrière-plan

`bg-scroll`, `bg-local` et `bg-fixed` ensemble `background-attachment`, ancrer l'arrière-plan à la boîte élément, son contenu de défilement, ou le viewport. Utilisez-les pour les panneaux défilables avec une image de fond ou pour garder un arrière-plan fixe pendant que la page fait défiler sur lui.

## Exemple

Faites défiler chaque panneau à la molette, par un geste tactile ou au clavier après y avoir placé le focus avec Tab. `bg-scroll` immobilise le fond dans le panneau, `bg-local` le fait défiler avec le contenu et `bg-fixed` le fixe à la fenêtre.

:::example {id="utilities/background/background-attachment" label="bg-scroll, bg-local et bg-fixed"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-fixed` | `background-attachment: fixed` | — |
| `bg-local` | `background-attachment: local` | — |
| `bg-scroll` | `background-attachment: scroll` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:bg-fixed`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Utilisation

### Choisir un utilitaire

| Classe | Quand le contenu de l'élément s'affiche | Quand la page défile |
| :--- | :--- | :--- |
| `bg-scroll` | Il reste immobile. | Déplace avec l'élément |
| `bg-local` | Déplace avec le contenu | Déplace avec l'élément |
| `bg-fixed` | Il reste immobile. | Séjours fixés dans la fenêtre |

`bg-scroll` est le navigateur par défaut. Utilisez-le pour restaurer ce comportement à un point de rupture plus large.

### Taille et position combinées

Utilitaires de fixation contrôlent l'ancrage. Utilisez la taille, la position et les utilitaires répétitifs pour ces paramètres. Fournissez l'image avec `background-image` dans le projet CSS ou dans un attribut `style`.

```html
<section class="bg-fixed bg-cover bg-center"
         style="background-image: url(/images/hero.jpg)">
  …
</section>
```

### Largeur de la fenêtre

Un préfixe de point de rupture s'applique à partir de cette largeur vers le haut. Par exemple, `md:bg-fixed` permet un arrière-plan fixe uniquement sur des écrans plus larges.

```html
<section class="bg-scroll md:bg-fixed bg-cover">…</section>
```

## Limites

- Les navigateurs mobiles rendent souvent `bg-fixed` comme `bg-scroll`. Activez l'effet à un point de rupture plus large.
- `bg-fixed` repeint l'arrière-plan comme les pages défilent, ce qui peut ralentir les pages longues.
- Cette famille n'a pas de préfixes d'état.

## Voir aussi

- [Taille de l’arrière-plan](/fr/utilities/background/background-size/)
- [Position de l’arrière-plan](/fr/utilities/background/background-position/)
- [Débordement](/fr/utilities/layout/overflow/)
