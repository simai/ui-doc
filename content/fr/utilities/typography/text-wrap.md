---
title: "Retour à la ligne"
description: "Contrôle l'emballage des titres équilibrés et des paragraphes lisibles."
---

# Retour à la ligne

Ces classes contrôlent la façon dont le navigateur enveloppe le texte. Utilisez `text-balance` pour les titres avec des lignes de longueur similaire, `text-pretty` pour les paragraphes pour éviter un mot unique sur la dernière ligne et `text-nowrap` pour garder le texte sur une ligne.

## Exemple

L'étiquette ci-dessus montre sa classe. Les classes conservent le balisage et copient le texte sans insérer de caractères de rupture de ligne.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

[Conditions](/fr/guide/utilities/conditions/). La largeur de l'écran et les préfixes d'état sont indisponibles.

Les classes et variables proviennent de la version CSS et sont mises à jour avec chaque version.

## Utilisation

| Classe | Cas d'utilisation |
|:---|:---|
| `text-wrap` | enveloppement normal à l'extrémité du bloc |
| `text-balance` | courts titres et texte introductif couvrant quelques lignes |
| `text-pretty` | paragraphes |
| `text-nowrap` | boutons, étiquettes, commandes et lignes de code |

```html
<h2 class="text-balance">Long cap couvrant plusieurs lignes</h2>
<p class="text-pretty">Paragraphe avec une ligne finale équilibrée...</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

Manipuler le débordement sur les lignes avec `text-nowrap` en ajoutant le défilement avec `overflow-auto` ou la tronçonnation avec `truncate`.

## Limites

- Les navigateurs appliquent `text-balance` uniquement sur les blocs couvrant quelques lignes. Ils ne équilibrent pas les passages longs.
- Les navigateurs qui prennent en charge `text-balance` et `text-pretty` les appliquent. D'autres navigateurs enveloppent le texte normalement.
- Cette famille n'a pas de préfixes d'écran ou d'état.

## Voir aussi

- [Traitement des espaces](/fr/utilities/typography/white-space/)
- [Coupure des mots](/fr/utilities/typography/word-break/)
- [Débordement de texte](/fr/utilities/typography/text-overflow/)
