---
title: "Procédure"
description: "Présentez des étapes numérotées dans l’ordre de lecture, chacune avec son propre contenu."
profile: reference
---

# Procédure

:badge[sf-procedure]{variant=outline scheme=on-surface size=1/2} :badge[1.4.0]{variant=outline scheme=on-surface size=1/2}

Une procédure présente des actions successives de haut en bas, par exemple pour une installation, une configuration ou une migration. Chaque étape peut contenir des paragraphes, des listes, du code ou d’autres éléments. Un numéro entouré d’un cercle s’aligne sur la première ligne de l’étape ; un trait le relie au numéro suivant. Un compteur CSS produit les numéros et un pseudo-élément trace le trait. Aucun JavaScript n’est nécessaire.

## Exemple

:::example {id="components/procedure/overview" label="Étapes avec une étape terminée"}
:::

## Balisage

L'exemple ci-dessus montre le balisage minimal : `<ol class="sf-procedure">` contenant un `<li class="sf-procedure-step">` par étape avec `sf-procedure-title` et `sf-procedure-content`.

- Utilisez `.sf-procedure` sur un `ol` natif. Le composant supprime les marqueurs par défaut de liste et numérote les étapes de 1.
- Utilisez `.sf-procedure-step` sur un `li` natif pour chaque étape. Le marqueur se trouve dans la première colonne et le titre et le contenu occupent la seconde.
- `.sf-procedure-title` est un en-tête court et optionnel centré sur le marqueur. Sans lui, la première ligne de contenu apparaît à côté du marqueur.
- `.sf-procedure-content` empile le contenu étape dans une colonne avec l'espacement de texte et réinitialise ses marges de bloc.

La ligne de connexion atteint le début de l'étape suivante, en gardant les marqueurs connectés à n'importe quelle hauteur d'étape.

Pour montrer l'écran auquel un utilisateur a atteint dans un flux de travail, utilisez [`sf-steps`](/fr/components/navigation/step/). Une procédure présente des instructions lisibles. Son nombre ressemble à un marqueur `sf-steps` : un cercle creux aussi haut qu'une ligne de texte (24 px, ou 20 sur les téléphones et dans des régions compactes).

Le bloc de contenu `content.steps` utilise ce composant. `props.current` marque les étapes précédentes comme terminées et désigne l’étape indiquée comme étape en cours. Réglez `props.layout` sur `timeline` ou `list`. Voir [Blocs de contenu](/fr/guide/layouts/content-and-data/content-types/).

## Variantes

### Sans connecteur

`sf-procedure--list` • [Référence](#classes)

Utilisez `sf-procedure--list` pour supprimer la ligne de connexion dans une liste courte.

:::example {id="components/procedure/list" label="Courte liste des étapes"}
:::

## États

Une procédure peut suivre le lecteur. Utilisez `sf-procedure-step--complete` pour remplir un marqueur étape complété avec la couleur primaire et `sf-procedure-step--current` pour tracer l'étape actuelle. Sans ces classes tous les marqueurs sont neutres.

:::example {id="components/procedure/states" label="Étapes terminées, en cours et à venir"}
:::

## Accessibilité

Marquez également l'étape actuelle avec `aria-current="step"` afin que les lecteurs d'écran puissent l'identifier. En mode couleurs forcées, les contours de marqueur et la ligne de connexion utilisent `CanvasText`.
## Classes

| Élément | Classes |
|:---|:---|
| Bloc | `sf-procedure` |
| Éléments | `sf-procedure-content`, `sf-procedure-step`, `sf-procedure-step--complete`, `sf-procedure-step--current`, `sf-procedure-title` |
| Modificateurs | `sf-procedure--list` |

Les classes et les variables sont extraites de la feuille CSS distribuée avec le framework. Les listes sont mises à jour à chaque version.

## Variables

### Personnalisation

Ces variables publiques permettent de personnaliser le composant. Leurs noms sont stables : comme pour les attributs, tout changement de nom ou toute suppression doit être annoncé à l’avance dans le journal des modifications. Le Framework laisse ces variables sans valeur. Définissez-les sur le composant (`.sf-procedure`) ou sur l’un de ses ancêtres. Elles règlent son apparence au repos. Les styles de survol, de focus, d’appui, de désactivation et d’erreur restent prioritaires pour que chaque état soit perceptible.

| Variable | Description | Valeur par défaut |
|:---|:---|:---|
| `--sf-procedure-marker-background-color` | Remplir le marqueur d'étape. Le nom par défaut est un cercle non rempli comme un marqueur de sf-pas. Les étapes terminées et actuelles ont leurs propres remplissages. Le nom de l'héritage --sf-procedure-marker-background reste disponible comme un repli jusqu'en 2027-01-01. | `transparent` |
| `--sf-procedure-marker-color` | Numéro dans un marqueur d'étape à venir, dans la même couleur de texte d'incitation qu'un marqueur d'étapes sf. Une étape terminée montre une marque de coche. L'étape actuelle montre son numéro dans la couleur de base. | `var(--sf-on-surface-variant)` |
| `--sf-procedure-line-color` | Couleur de la ligne au marqueur suivant. | `var(--sf-outline-variant)` |
| `--sf-procedure-line-width` | Largeur de la ligne entre les marqueurs. | `var(--sf-px)` |
| `--sf-procedure-gap` | Écart entre les étapes. | `var(--sf-content--space-related)` |
| `--sf-procedure-indent` | Écart entre le marqueur et le contenu de l'étape : 12 à toutes les largeurs et densités, correspondant à l'écart entre le marqueur et l'étiquette en sf-pas. | `calc(var(--sf-a8) + var(--sf-procedure--ring) * 2)` |

```css
.sf-procedure {
  --sf-procedure-marker-background-color: transparent;
}
```

### Détails d’implémentation

Les autres variables sont internes. Les modificateurs leur attribuent une valeur que lisent les différentes parties du composant. Leurs noms et leur fonctionnement peuvent changer à chaque version. Évitez de les définir dans les styles du projet. Les valeurs par défaut proviennent des règles de base (`.sf-procedure`). Lorsqu’aucune valeur par défaut n’est indiquée, seuls les modificateurs définissent la variable.

| Variable | Valeur par défaut | Propriété contrôlée |
|:---|:---|:---|
| `--sf-procedure--check` | `var(--sf-px)` | `background-image` |
| `--sf-procedure--gap` | `var(--sf-procedure-gap, var(--sf-content--space-related))` | `gap`, `bottom`, `inset-block-end` |
| `--sf-procedure--line-width` | `var(--sf-procedure-line-width, var(--sf-px))` | `inset-inline-start`, `width`, `inline-size` |
| `--sf-procedure--marker-size` | `var(--sf-text-height-1)` | `grid-template-columns`, `width`, `inline-size`, `height`, `block-size`, `top`, `inset-block-start`, `inset-inline-start`, `min-height`, `min-block-size`, `padding-top`, `padding-block-start` |
| `--sf-procedure--ring` | `calc(var(--sf-px) * 2)` | `grid-column-gap`, `-moz-column-gap`, `column-gap`, `outline`, `outline-offset`, `top`, `inset-block-start`, `bottom`, `inset-block-end` |
