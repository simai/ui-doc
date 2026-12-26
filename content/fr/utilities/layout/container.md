---
title: "Conteneur"
description: "Limitez la largeur du contenu selon le point de rupture et ajoutez une marge intérieure de chaque côté."
---

# Conteneur

`container` occupe la largeur disponible jusqu’à la limite du point de rupture actif et ménage une marge intérieure de chaque côté. Appliquez cette classe à la colonne principale, à l’en-tête ou au pied de page. Le contenu reste lisible sur un écran large et ne touche pas les bords sur un écran étroit.

## Exemple

### Conteneur et centrage

Le pointillé délimite la largeur disponible. Le fond clair représente le conteneur avec ses marges intérieures, et le fond foncé son contenu. Faites varier la largeur de la fenêtre : la largeur maximale et les marges intérieures changent à chaque point de rupture. Sans `m-inline-auto`, le conteneur reste aligné au début de la ligne.

:::example {id="utilities/layout/container" label="container et m-inline-auto"}
:::

### Activer le conteneur à partir d’un point de rupture

Le préfixe prend effet dès que la fenêtre atteint la largeur indiquée. Redimensionnez-la : en dessous de `md`, l’élément n’a ni la marge intérieure ni la largeur maximale du conteneur. À partir de `md`, il devient un conteneur.

:::example {id="utilities/layout/container-responsive" label="md:container"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `container` | `width: 100%; padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-1))); à partir de sm : width: 100%; max-width: var(--sf-breakpoint-sm); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-2))); à partir de md : width: 100%; max-width: var(--sf-breakpoint-md); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-3))); à partir de lg : width: 100%; max-width: var(--sf-breakpoint-lg); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-4))); à partir de xl : width: 100%; max-width: var(--sf-breakpoint-xl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-5))); à partir de xxl : width: 100%; max-width: var(--sf-breakpoint-xxl); padding-inline-start: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6))); padding-inline-end: var(--sf-container--inset, var(--sf-container-gutter, var(--sf-space-6)))` | — |
| `container-flush` | `--sf-container--inset: 0px` | — |
| `container-breakout` | `width: auto; max-width: none; margin-inline-start: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); margin-inline-end: calc(50% - var(--sf-container-breakout-page, var(--sf-container-breakout--page, 100vw)) / 2); html:has(.container-breakout) { container-type: inline-size }; html:has(.container-breakout) body { --sf-container-breakout--page: 100cqi }` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : `sm:`, `md:`, `lg:`, `xl:`, `xxl:` ; préfixes d’état : aucun. Exemple : `sm:container`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-container-gutter` | Définie par le thème |
| `--sf-space-1` | `var(--sf-b2); à partir de lg : var(--sf-b6)` |
| `--sf-space-2` | `var(--sf-b6); à partir de lg : var(--sf-c0)` |
| `--sf-breakpoint-sm` | `à partir de sm : var(--sf-g6)` |
| `--sf-space-3` | `var(--sf-b6); à partir de lg : var(--sf-c2)` |
| `--sf-breakpoint-md` | `à partir de md : var(--sf-h1)` |
| `--sf-space-4` | `var(--sf-c2); à partir de lg : var(--sf-c6)` |
| `--sf-breakpoint-lg` | `à partir de lg : var(--sf-h5)` |
| `--sf-space-5` | `var(--sf-c6); à partir de lg : var(--sf-d0)` |
| `--sf-breakpoint-xl` | `à partir de xl : var(--sf-h8)` |
| `--sf-space-6` | `var(--sf-c6); à partir de lg : var(--sf-d2)` |
| `--sf-breakpoint-xxl` | `à partir de xxl : var(--sf-i0)` |
| `--sf-container-breakout-page` | Définie par le thème |

## Utilisation

### Points de rupture du conteneur

`container` applique toujours `width: 100%` et ne dépasse jamais la largeur de son parent. Le point de rupture détermine les autres dimensions :

| Largeur de la fenêtre | Largeur maximale | Marge intérieure au début et à la fin de la ligne |
|:---|:---|:---|
| En dessous de `sm` | Aucune | `--sf-space-1` |
| À partir de `sm` | `--sf-breakpoint-sm` | `--sf-space-2` |
| À partir de `md` | `--sf-breakpoint-md` | `--sf-space-3` |
| À partir de `lg` | `--sf-breakpoint-lg` | `--sf-space-4` |
| À partir de `xl` | `--sf-breakpoint-xl` | `--sf-space-5` |
| À partir de `xxl` | `--sf-breakpoint-xxl` | `--sf-space-6` |

Avec le corps par défaut du navigateur, la largeur maximale de chaque palier est supérieure ou égale à la largeur de fenêtre qui le déclenche. Le conteneur occupe d’abord toute la largeur de la fenêtre, puis cesse de grandir lorsque celle-ci dépasse le maximum.

### Centrage

Par défaut, le conteneur n’a pas de marge extérieure. Ajoutez `m-inline-auto` pour le centrer :

```html
<main class="container m-inline-auto">
  <!-- contenu de la page -->
</main>
```

### Conteneur avec un préfixe de largeur

Les classes de `sm:container` à `xxl:container` appliquent, dès la largeur indiquée, la largeur maximale et la marge intérieure d’un seul palier. Ces valeurs se maintiennent aux paliers supérieurs : à `xl`, `md:container` conserve la limite de `--sf-breakpoint-md`. Utilisez un préfixe pour afficher le contenu bord à bord sur les petits écrans, par exemple dans une galerie plein écran.

```html
<section class="md:container m-inline-auto">
  <!-- bord à bord en dessous de md -->
</section>
```

### Personnaliser les marges intérieures

Définissez `--sf-container-gutter` dans le thème du projet ou sur un ancêtre commun pour uniformiser les marges intérieures du site. Tous les conteneurs, même ceux qui portent un préfixe de largeur, utilisent cette valeur. L’en-tête, le contenu et le pied de page restent ainsi alignés. Sans cette variable, les marges suivent les paliers du tableau ci-dessus.

```css
:root {
  --sf-container-gutter: var(--sf-space-4);
}
```

La variable fournit la même valeur à toutes les largeurs. Pour augmenter la marge sur les écrans larges, définissez une valeur à chaque point de rupture du thème ou laissez la variable indéfinie.

### Conteneur imbriqué

Le conteneur extérieur fournit déjà une marge intérieure. Ajoutez `container-flush` au conteneur imbriqué, par exemple dans un bloc de contenu ou un bandeau pleine largeur, pour supprimer sa propre marge intérieure. Les conteneurs imbriqués plus profondément conservent la leur.

```html
<main class="container m-inline-auto">
  <section class="bg-surface-container">
    <div class="container container-flush m-inline-auto">
      <!-- contenu du bloc aligné avec le reste de la page -->
    </div>
  </section>
</main>
```

### Modifier la largeur maximale

Pour définir une autre largeur maximale sur les grands écrans, appliquez [`max-container-{1–8}`](/fr/utilities/layout/max-container/) à un ancêtre.

## Limites

- Les marges intérieures suivent les côtés logiques. Elles se placent donc au début et à la fin de la ligne même lorsque le texte se lit de droite à gauche.
- `container` définit `max-width` et les marges intérieures. Des classes de largeur ou de marge intérieure sur le même élément peuvent les remplacer.
- Les paliers du conteneur dépendent de la largeur de la fenêtre. Pour adapter un bloc à l’espace qu’il occupe dans son conteneur, utilisez les [requêtes de conteneur](/fr/utilities/layout/query-container/).

## Voir aussi

- [Largeur maximale du conteneur](/fr/utilities/layout/max-container/)
- [Requêtes de conteneur](/fr/utilities/layout/query-container/)
- [Marge extérieure](/fr/utilities/indents/margin/)
