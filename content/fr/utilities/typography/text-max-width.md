---
title: "Longueur de la ligne"
description: "Limite un bloc de texte à une longueur de ligne lisible mesurée en caractères."
---

# Longueur de la ligne

Les classes `measure-*` limitent la largeur d'un bloc à 52, 80 ou 96 unités de caractères sur l'échelle de largeur. Utilisez-les pour les paragraphes d'article, les descriptions et les formulaires pour éviter que les lignes s'étendent sur des écrans larges.

## Exemple

### Valeurs

L'arrière-plan montre la largeur du bloc.

:::example {id="utilities/typography/text-max-width" label="measure-narrow, measure, measure-wide"}
:::

### Largeur de l'écran

Redimensionner la fenêtre. À `lg` et plus large, les lignes augmentent plus longtemps.

:::example {id="utilities/typography/text-max-width-responsive" label="measure-narrow lg:measure-wide"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `measure` | `max-width: var(--sf-measure-80)` | — |
| `measure-wide` | `max-width: var(--sf-measure-96)` | — |
| `measure-narrow` | `max-width: var(--sf-measure-52)` | — |
| `measure-20` | `max-width: var(--sf-measure-20)` | — |
| `measure-28` | `max-width: var(--sf-measure-28)` | — |
| `measure-36` | `max-width: var(--sf-measure-36)` | — |
| `measure-44` | `max-width: var(--sf-measure-44)` | — |
| `measure-52` | `max-width: var(--sf-measure-52)` | — |
| `measure-64` | `max-width: var(--sf-measure-64)` | — |
| `measure-80` | `max-width: var(--sf-measure-80)` | — |
| `measure-96` | `max-width: var(--sf-measure-96)` | — |

[Conditions](/fr/guide/utilities/conditions/). Les préfixes de largeur d'écran sont `sm:`, `md:`, `lg:`, `xl:` et `xxl:`. Les préfixes d'état ne sont pas disponibles. Exemple : `sm:measure`.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-measure-80` | `calc(80 * var(--sf-measure--char))` |
| `--sf-measure-96` | `calc(96 * var(--sf-measure--char))` |
| `--sf-measure-52` | `calc(52 * var(--sf-measure--char))` |
| `--sf-measure-20` | `calc(20 * var(--sf-measure--char))` |
| `--sf-measure-28` | `calc(28 * var(--sf-measure--char))` |
| `--sf-measure-36` | `calc(36 * var(--sf-measure--char))` |
| `--sf-measure-44` | `calc(44 * var(--sf-measure--char))` |
| `--sf-measure-64` | `calc(64 * var(--sf-measure--char))` |

## Utilisation

Les largeurs proviennent de l'échelle `--sf-measure-*`. Chaque unité de caractères est la moitié de la taille du texte de base ( `--sf-measure--char` ) et chaque étape couvre un nombre défini d'unités. Les échelles limites avec la taille du texte, la densité et la taille de police du navigateur pour maintenir le nombre de caractères cohérent.

| Classe | Largeur | Avec une taille de texte de 16 | Cas d'utilisation |
|:---|:---|:---|:---|
| `measure-narrow` | `--sf-measure-52` | 416 px | colonnes étroites, légendes et texte à côté d'une image |
| `measure` | `--sf-measure-80` | 640 px | texte du corps |
| `measure-wide` | `--sf-measure-96` | 768 px | texte de référence et tableaux intégrés dans le texte du corps |

Pour les autres étapes (20, 28, 36, 44 et 64 unités de caractères), régulez la largeur du bloc avec [`w-measure-*`, `max-w-measure-*`, ou `min-w-measure-*`](/fr/utilities/sizes/width/).

```html
<article class="measure">
  <p>Article paragraphe...</p>
</article>
```

## Limites

- La classe ne définit que `max-width`. Pour centrer le bloc, ajouter des marges `m-inline-auto` ou utiliser la mise en page parentale.
- Le nombre de caractères peut varier en texte avec des lettres larges ou dans une police monospace.

## Voir aussi

- [Taille du texte](/fr/utilities/typography/text-size/)
- [Largeur maximale](/fr/utilities/sizes/max-width/)
