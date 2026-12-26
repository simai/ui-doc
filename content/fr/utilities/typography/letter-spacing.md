---
title: "Espacement des lettres"
description: "Resserre ou relâche l'espacement entre les lettres."
---

# Espacement des lettres

Les classes `tracking-*` définissent l'espacement des lettres. Utilisez un suivi plus souple pour les étiquettes courtes en majuscules et un suivi plus serré pour les grandes rubriques où l'espacement normal semble trop large.

## Exemple

L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/typography/letter-spacing" label="Échelle d’espacement des lettres"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `tracking-tighter` | `letter-spacing: var(--sf-text--tracking-tighter)` | — |
| `tracking-tight` | `letter-spacing: var(--sf-text--tracking-tight)` | — |
| `tracking-wide` | `letter-spacing: var(--sf-text--tracking-wide)` | — |
| `tracking-wider` | `letter-spacing: var(--sf-text--tracking-wider)` | — |
| `tracking-widest` | `letter-spacing: var(--sf-text--tracking-widest)` | — |
| `tracking-normal` | `letter-spacing: var(--sf-text--tracking-no-tracking)` | — |

Pour les noms de classe précédents et leurs remplacements, voir [Mise à jour d'un projet](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-text--tracking-tighter` | `-0.05em` |
| `--sf-text--tracking-tight` | `-0.025em` |
| `--sf-text--tracking-wide` | `0.025em` |
| `--sf-text--tracking-wider` | `0.05em` |
| `--sf-text--tracking-widest` | `0.1em` |
| `--sf-text--tracking-no-tracking` | `0em` |

## Utilisation

Spacing utilise des unités `em`, donc il grandit avec la taille de la police.

```html
<p class="uppercase tracking-wider text-1/2">Chapitre</p>
<h1 class="text-12 tracking-tight">Grande position</h1>
```

`tracking-no-tracking` définit un espacement zéro lettre, par exemple pour annuler le suivi hérité d'un parent.

## Limites

- Dans un long paragraphe, un espacement excessif des lettres empêche de reconnaître facilement les mots entiers. Réservez-le aux libellés.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Mise en forme du texte](/fr/utilities/text-formatting/text-formatting-text/)
- [Taille du texte](/fr/utilities/typography/text-size/)
