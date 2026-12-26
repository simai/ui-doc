---
title: "Décalage du soulignement"
description: "Déplace le soulignement loin du texte pour clarifier les descenteurs de lettres."
---

# Décalage du soulignement

Les classes `decoration-offset-*` définissent la distance entre le texte et son accent. Utilisez-les pour nettoyer les descendants ou placer la ligne nettement plus loin sous le texte.

## Exemple

Comparer les décalages de soulignement. L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/text-formatting/text-decoration-offset" label="Échelle de compensation"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `decoration-offset-auto` | `text-underline-offset: auto` | — |
| `decoration-offset-0` | `text-underline-offset: var(--sf-a0)` | — |
| `decoration-offset-1` | `text-underline-offset: var(--sf-a1)` | — |
| `decoration-offset-2` | `text-underline-offset: var(--sf-a2)` | — |
| `decoration-offset-3` | `text-underline-offset: var(--sf-a3)` | — |
| `decoration-offset-4` | `text-underline-offset: var(--sf-a4)` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-a0` | `0rem` |
| `--sf-a1` | `0.0625rem` |
| `--sf-a2` | `0.125rem` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |

## Utilisation

Offset s'applique uniquement aux points forts. Ajoutez la classe à un élément avec `underline` ou à un lien. `decoration-offset-auto` restaure le décalage automatique du navigateur.

```html
<a class="underline decoration-offset-2" href="/en/">Documentation</a>
```

Combiner le décalage avec une épaisseur `decoration-*` pour faire ressortir un soulest, par exemple sous l'élément de menu actif.

## Limites

- Le décalage laisse `overline` et `line-through` en place.
- L'échelle utilise des unités `rem` et ne croît pas avec la taille de la police de l'élément. Le même décalage semble plus petit sur un texte très large.

## Voir aussi

- [Traits de décoration du texte](/fr/utilities/text-formatting/text-decoration/)
- [Épaisseur des traits de décoration](/fr/utilities/text-formatting/text-formatting-thickness/)
