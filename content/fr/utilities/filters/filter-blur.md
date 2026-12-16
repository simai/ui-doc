---
title: "Flou de l’élément"
description: "Appliquer un flou léger, moyen ou fort sur un élément et son contenu."
---

# Flou de l’élément

Les classes `blur-*` flouent l'ensemble de l'élément, y compris les images, le texte et l'arrière-plan. Utilisez-les pour les paramètres de position de l'image, un arrière-plan muet derrière une boîte de dialogue ou un effet de hover.

## Exemple

### Échelle

Choisissez parmi trois niveaux de flou ou pas de flou. `blur` et `blur-medium` ont le même effet.

:::example {id="utilities/filters/filter-blur" label="Niveaux de flou"}
:::

### Au survol

Passez l'image sur l'image pour la mettre en évidence.

:::example {id="utilities/filters/filter-blur-hover" label="hover:blur-none"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `blur-small` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-small))` | — |
| `blur-medium` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-medium))` | — |
| `blur-large` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-large))` | — |
| `blur-none` | `--sf-blur:; --sf-brightness:; --sf-contrast:; --sf-grayscale:; --sf-hue-rotate:; --sf-invert:; --sf-saturate:; --sf-sepia:; --sf-drop-shadow:; filter: var(--sf-blur) var(--sf-brightness) var(--sf-contrast) var(--sf-grayscale) var(--sf-hue-rotate) var(--sf-invert) var(--sf-saturate) var(--sf-sepia) var(--sf-drop-shadow); --sf-blur: blur(var(--sf-blur-none))` | — |

Pour les noms de classe et leurs remplacements, voir [Noms de classe précédents](/fr/guide/connection/updating/#anciens-noms-de-classes).

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:blur-small`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-blur-small` | `var(--sf-a2); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-medium` | `var(--sf-a4); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-large` | `var(--sf-a8); (prefers-reduced-transparency: reduce): var(--sf-blur-none)` |
| `--sf-blur-none` | `var(--sf-a0)` |

## Utilisation

### Choisissez un niveau

| Classe | Jeton | Rayon |
| :--- | :--- | ---: |
| `blur-none` | `--sf-blur-none` | 0 |
| `blur-small` | `--sf-blur-small` | 2px |
| `blur`, `blur-medium` | `--sf-blur-medium` | 4px |
| `blur-large` | `--sf-blur-large` | 8px |

Les valeurs supposent `1rem = 16px`. [Flou de l’arrière-plan](/fr/utilities/backdrop-filter/backdrop-blur/) utilise les mêmes jetons, donc un changement de jetons affecte les deux familles.

### Effet au survol

Utilisez `transition` pour un changement de filtre lisse :

```html
<img class="blur-large hover:blur-none transition" src="photo.jpg" alt="Photographie">
```

Utilisez `blur-none` pour supprimer un flou appliqué par un préfixe d'état ou de viewport.

## Limites

- Une seule classe de filtre peut agir sur un élément. Chaque famille (`blur-*`, `brightness-*`, `contrast-*`, `grayscale`, `hue-rotate-*`, `invert`, `saturate-*` ou `sepia`) définit la propriété `filter` entière et réinitialise les autres fonctions. Avec `blur-small grayscale`, la dernière règle dans la feuille CSS l’emporte. Pour combiner deux filtres, appliquez la deuxième classe à un conteneur autour de l’élément.
- Une classe `hover:` définit également l'ensemble du filtre. En planant, il remplace le filtre élément.
- Toute valeur, y compris `blur-none`, crée un contexte d’empilement et un bloc contenant pour les descendants avec `position: fixed`.

## Voir aussi

- [Flou de l’arrière-plan](/fr/utilities/backdrop-filter/backdrop-blur/)
- [Opacité](/fr/utilities/filters/opacity/)
- [Mode de fusion](/fr/utilities/filters/mix-blend-mode/)
