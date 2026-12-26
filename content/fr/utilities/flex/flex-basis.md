---
title: "Taille de base des éléments flexibles"
description: "Définissez la taille d'un élément flexible avant que le conteneur distribue de l'espace libre ou rétrécit ses éléments."
---

# Taille de base des éléments flexibles

Les classes `basis-*` définissent `flex-basis`, la taille initiale d'un élément flexible le long de l'axe principal, en fraction du conteneur, un pourcentage, ou un mot clé. Utilisez-les pour donner des largeurs proportionnelles aux éléments dans une rangée.

## Exemple

### Fractions

Les fractions sont relatives à la largeur du conteneur. L'étiquette ci-dessus montre les classes des éléments de la rangée.

:::example {id="utilities/flex/flex-basis" label="Fractions : moitiés, tiers, quarts et douzièmes"}
:::

### Pourcentages

`basis-1` par `basis-100` spécifier un pourcentage de la largeur du conteneur par des augmentations d'un pour cent.

:::example {id="utilities/flex/flex-basis-percent" label="basis-10, basis-25, basis-50, basis-75, basis-100"}
:::

### auto, 0 et px

Avec `grow`, les deux éléments prennent de l'espace libre. Avec `basis-auto`, chacun commence à la largeur de son texte, de sorte que l'élément plus long reste plus large. Avec `basis-0`, tous deux commencent à zéro et obtenir des parts égales.

:::example {id="utilities/flex/flex-basis-auto" label="basis-auto, basis-0 et basis-px"}
:::

### Largeur de la fenêtre

Un préfixe de largeur applique la classe à cette largeur de viewport et au-dessus. Redimensionner le viewport. Les éléments apparaissent une par rangée sur des écrans étroits, deux de `md` vers le haut et quatre de `lg` vers le haut dans le deuxième exemple.

:::example {id="utilities/flex/flex-basis-responsive" label="Base flexible par largeur de la vue"}
:::

## Classes

| Classe | CSS | Valeurs |
| :--- | :--- | :--- |
| `basis-auto` | `flex-basis: auto` | — |
| `basis-1/2` | `flex-basis: 50%` | — |
| `basis-1/3` | `flex-basis: 33.333333%` | — |
| `basis-2/3` | `flex-basis: 66.666667%` | — |
| `basis-1/4` | `flex-basis: 25%` | — |
| `basis-3/4` | `flex-basis: 75%` | — |
| `basis-1/5` | `flex-basis: 20%` | — |
| `basis-2/5` | `flex-basis: 40%` | — |
| `basis-3/5` | `flex-basis: 60%` | — |
| `basis-4/5` | `flex-basis: 80%` | — |
| `basis-1/6` | `flex-basis: 16.666667%` | — |
| `basis-5/6` | `flex-basis: 83.333333%` | — |
| `basis-1/12` | `flex-basis: 8.333333%` | — |
| `basis-5/12` | `flex-basis: 41.666667%` | — |
| `basis-7/12` | `flex-basis: 58.333333%` | — |
| `basis-11/12` | `flex-basis: 91.666667%` | — |
| `basis-full` | `flex-basis: 100%` | — |
| `basis-px` | `flex-basis: 1px` | — |
| `basis-0` | `flex-basis: 0` | — |

Pour les noms de classe précédents dans ce module et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : largeurs de la vue `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Pas de variantes d'état. Exemple : `sm:basis-auto`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

### Choisir une classe

- Utilisez des fractions de `basis-1/2` à `basis-11/12` pour les présentations de colonnes. Les fractions disponibles comprennent les moitiés, les tiers, les quarts, les sixièmes et les douzièmes.
- Utilisez des pourcentages de `basis-1` à `basis-100` lorsque la fraction dont vous avez besoin est en dehors de l'échelle.
- `basis-auto` prend la taille de `width` ou du contenu.
- `basis-0` avec `grow` répartit également l’espace libre, quel que soit le contenu. [`flex-1`](/fr/utilities/flex/flexibility/) donne le même résultat.
- `basis-full` et `basis-1/1` utilisent tous deux la largeur complète du conteneur. Dans un conteneur d'emballage, l'article occupe sa propre rangée.

### Colonnes avec retour à la ligne

Combiner base flexible avec `flex-wrap`. Les éléments avec `basis-full` occupent une rangée chacune. Avec un préfixe de largeur, plusieurs éléments peuvent partager une rangée.

```html
<div class="flex flex-wrap">
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Carte</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Carte</div>
  <div class="basis-full md:basis-1/2 lg:basis-1/3">Carte</div>
</div>
```

## Limites

- Lorsque l'espace est serré, `flex-shrink` peut permettre à un objet de se rétrécir. Lorsque l'espace est disponible, `flex-grow` peut lui permettre de se développer. Les fractions qui totalisent la largeur du conteneur ne laissent pas de place pour `gap`, donc les éléments avec `basis-1/2` et un écart entre eux se rétrécissent.
- Dans un conteneur flexible avec `flex-col`, base flexible définit la hauteur.
- `basis-0` ne peut pas réduire un élément en dessous de sa largeur minimale de contenu. Un mot long ou une image peut garder l'élément large.

## Voir aussi

- [Propriété raccourcie flex](/fr/utilities/flex/flexibility/)
- [Facteur d’agrandissement](/fr/utilities/flex/flex-grow/)
- [Facteur de réduction](/fr/utilities/flex/flex-shrink/)
- [Retour à la ligne des éléments flexibles](/fr/utilities/flex/flex-wrap/)
