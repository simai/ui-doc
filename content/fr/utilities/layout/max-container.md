---
title: "Largeur maximale du conteneur"
description: "Définit une limite de largeur personnalisée pour les conteneurs nichés sur des écrans larges, en surpassant leurs limites de point de rupture."
---

# Largeur maximale du conteneur

Appliquez `max-container-{1–8}` à un ancêtre pour modifier la largeur limite des éléments [`container`](/fr/utilities/layout/container/) nichés. Utilisez-le lorsqu'une page ou une section doit être plus étroite ou plus large que le conteneur habituel sur des écrans larges.

## Exemple

Le contour en tirets marque l'élément `max-container-*`. Le remplissage marque le `container m-inline-auto` niché. Accélère la fenêtre jusqu'à `lg` ou au-dessus pour voir la limite entrer en vigueur. En dessous de `lg`, les trois conteneurs ont la même largeur.

:::example {id="utilities/layout/max-container" label="container dans max-container-1 et max-container-8"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `max-container-1` (`.max-container-1 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-1--size-max)` | — |
| `max-container-2` (`.max-container-2 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-2--size-max)` | — |
| `max-container-3` (`.max-container-3 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-3--size-max)` | — |
| `max-container-4` (`.max-container-4 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-4--size-max)` | — |
| `max-container-5` (`.max-container-5 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-5--size-max)` | — |
| `max-container-6` (`.max-container-6 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-6--size-max)` | — |
| `max-container-7` (`.max-container-7 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-7--size-max)` | — |
| `max-container-8` (`.max-container-8 .container`) | `width: 100%; à partir de lg : max-width: var(--sf-container-8--size-max)` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : aucun.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Variables

Ces classes utilisent les jetons du thème. La modification d’un jeton s’applique à toutes les classes, à tous les composants et à toutes les règles du thème qui l’utilisent. Définissez-le dans le thème du projet. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-container-1--size-max` | `à partir de lg : var(--sf-h5)` |
| `--sf-container-2--size-max` | `à partir de lg : var(--sf-h6)` |
| `--sf-container-3--size-max` | `à partir de lg : var(--sf-h8)` |
| `--sf-container-4--size-max` | `à partir de lg : var(--sf-i0)` |
| `--sf-container-5--size-max` | `à partir de lg : var(--sf-i1)` |
| `--sf-container-6--size-max` | `à partir de lg : var(--sf-i2)` |
| `--sf-container-7--size-max` | `à partir de lg : var(--sf-i3)` |
| `--sf-container-8--size-max` | `à partir de lg : var(--sf-i4)` |

## Utilisation

### Comment fonctionne la classe

`max-container-{N}` agit sur chaque élément niché avec la classe `container`. Il laisse l'élément portant la classe inchangé:

- À chaque largeur de viewport, il définit `width: 100%`.
- De `lg` vers le haut, il place `max-width: var(--sf-container-{N}--size-max)` au lieu de la limite du point de rupture du conteneur.

Le conteneur garde son espacement intérieur. En dessous de `lg`, il suit son point de rupture habituel.

```html
<body class="max-container-4">
  <header class="container m-inline-auto">…</header>
  <main class="container m-inline-auto">…</main>
</body>
```

### Choisissez une valeur

Les nombres plus élevés permettent des conteneurs plus larges. Une limite inférieure à la largeur du point de rupture du conteneur la rétrécit. Une limite supérieure permet de croître au-delà de cette largeur. `max-container-1` correspond à la limite `lg`, `max-container-3` correspond à `xl` et `max-container-4` correspond à `xxl`. Les limites par défaut sont de 60rem pour `1`, 64rem pour `2`, 72rem pour `3`, 80rem pour `4`, 88rem pour `5`, 96rem pour `6`, 104rem pour `7` et 112rem pour `8`. Pour modifier ces tailles dans le projet, mettez les variables `--sf-container-{N}--size-max` du tableau ci-dessus dans votre thème.

## Limites

- La classe cible les éléments avec la classe `container` simple. Il n'a aucun effet sur les conteneurs préfixés comme `md:container`.
- Cette classe n'a pas de point de rupture ou de variante d'état. Par exemple, il n'y a pas de `md:max-container-4`.
- Le point de rupture `lg` se réfère à la largeur de la vue, indépendamment de la largeur de l'ancêtre.

## Voir aussi

- [Conteneur](/fr/utilities/layout/container/)
- [Largeur maximale](/fr/utilities/sizes/max-width/)
