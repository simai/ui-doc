---
title: "Retrait de première ligne"
description: "Indique la première ligne d'un paragraphe par une étape sur l'échelle d'espacement."
---

# Retrait de première ligne

Les classes `indent-*` définissent le retrait de première ligne. Utilisez-les pour séparer les paragraphes d’un texte continu par un retrait, par exemple dans un article, un contrat ou un livre.

## Exemple

L'étiquette ci-dessus montre sa classe.

:::example {id="utilities/typography/text-indent" label="indent-0 … indent-5"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `indent-0` | `text-indent: var(--sf-0)` | — |
| `indent-1` | `text-indent: var(--sf-space-1)` | — |
| `indent-2` | `text-indent: var(--sf-space-2)` | — |
| `indent-3` | `text-indent: var(--sf-space-3)` | — |
| `indent-4` | `text-indent: var(--sf-space-4)` | — |
| `indent-5` | `text-indent: var(--sf-space-5)` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Variables

Ces classes lisent des jetons de thème. Changer un jeton affecte chaque classe, composant et style de thème qui l'utilise. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-0` | `0` |
| `--sf-space-1` | `var(--sf-b2)` (à partir de `lg` : `var(--sf-b6)` ) |
| `--sf-space-2` | `var(--sf-b6)` (à partir de `lg` : `var(--sf-c0)` ) |
| `--sf-space-3` | `var(--sf-b6)` (à partir de `lg` : `var(--sf-c2)` ) |
| `--sf-space-4` | `var(--sf-c2)` (à partir de `lg` : `var(--sf-c6)` ) |
| `--sf-space-5` | `var(--sf-c6)` (à partir de `lg` : `var(--sf-d0)` ) |

## Utilisation

Les valeurs proviennent de l'échelle `--sf-space-*` utilisée pour les marges et la marge intérieure. `indent-0` supprime l'indentation, par exemple du premier paragraphe après un titre.

```html
<article>
  <p class="indent-0">Premier paragraphe sans tiret.</p>
  <p class="indent-3">Paragraphe suivant avec un retrait de première ligne.</p>
</article>
```

## Limites

- `indent-2` et `indent-3` donnent la même indentation parce que `--sf-space-2` et `--sf-space-3` sont égales.
- L'indentation suit le début de la ligne. Dans un document de droite à gauche, elle commence sur la droite.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Marges](/fr/utilities/indents/margin/)
