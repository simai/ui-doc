---
title: "Couleurs d’arrière-plan des marques"
description: "Remplir un élément avec une couleur de marque de service pour les boutons de partage ou les liens de profil."
---

# Couleurs d’arrière-plan des marques

`bg-{service}` remplit un élément avec la couleur de marque d'un réseau social ou service de messagerie. Utilisez-le pour les boutons de partage et les liens de profil où la couleur reconnaissable du service importe plus que la couleur du thème.

## Exemple

### Couleurs de marque des services

Chaque échantillon est étiqueté avec sa classe de remplissage.

:::example {id="utilities/background/background-color-brand" label="Couleurs de la marque"}
:::

### Couleur au survol

Utilisez le préfixe `hover:` pour appliquer la couleur de service au survol.

:::example {id="utilities/background/background-color-brand-hover" label="hover:bg-whatsapp et hover:bg-telegram"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `bg-fb` | `background-color: #2B74E1` | — |
| `bg-fb-messenger` | `background-color: #e72c83; background-image: linear-gradient(to bottom, #e72c83 0%, #a742c6 100%)` | — |
| `bg-youtube` | `background-color: #F60D00` | — |
| `bg-whatsapp` | `background-color: #30B944` | — |
| `bg-instagram` | `background-color: #d6249f; background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%)` | — |
| `bg-wechat` | `background-color: #2CAD19` | — |
| `bg-tiktok` | `background-color: #000000; .bg-tiktok:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tiktok:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-sinaweibo` | `background-color: #E32429` | — |
| `bg-qq` | `background-color: #000000; .bg-qq:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-qq:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-telegram` | `background-color: #36A7E7` | — |
| `bg-snapchat` | `background-color: #FDFC02` | — |
| `bg-kuaishou` | `background-color: #F74908` | — |
| `bg-qzone` | `background-color: #FACE00` | — |
| `bg-pinterest` | `background-color: #CD0900` | — |
| `bg-twitter` | `background-color: #349AEF` | — |
| `bg-reddit` | `background-color: #F74502` | — |
| `bg-quora` | `background-color: #B92C26` | — |
| `bg-skype` | `background-color: #00aff0; background: linear-gradient(#88d9f8, #00aff0)` | — |
| `bg-msteams` | `background-color: #2C3794` | — |
| `bg-linkedin` | `background-color: #2466C2` | — |
| `bg-vk` | `background-color: #0077FF` | — |
| `bg-viber` | `background-color: #7360F2` | — |
| `bg-vimeo` | `background-color: #1AB7EA` | — |
| `bg-ok` | `background-color: #EE8208` | — |
| `bg-tumblr` | `background-color: #001935; .bg-tumblr:not(.focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }; .bg-tumblr:not(:focus-visible) { outline: var(--sf-line--border) solid light-dark(transparent, var(--sf-outline-variant)); outline-offset: calc(-1 * var(--sf-line--border)) }` | — |
| `bg-behance` | `background-color: #0057FF` | — |
| `bg-soundcloud` | `background-color: #FF5500` | — |

Conditions ([Comment fonctionnent les conditions](/fr/guide/utilities/conditions/)) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:bg-fb`.

Les listes de classes et de variables proviennent du CSS de la version et sont mises à jour avec chaque version.

## Variables

Ces classes lisent les jetons de thème suivants. Changer un jeton affecte chaque classe, composant et thème qui l'utilise. Définissez-le dans le thème du projet pour des résultats cohérents. Voir [Tous les jetons](/fr/guide/colour/all-tokens/).

| Variable | Valeur par défaut |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |

## Utilisation

Les couleurs de la marque restent les mêmes sur les thèmes. Choisissez et vérifiez un texte ou une couleur d'icône contrastant. Fonds lumineux tels que `bg-snapchat` et `bg-qzone` ont besoin de texte sombre. Utilisez le texte lumineux sur les autres.

```html
<a class="inline-flex items-center gap-1 p-x-3 p-y-2 radius-ui bg-telegram color-on-surface-inverse-fixed"
   href="https://t.me/share/url?url=…">Telegram</a>
```

Pour une ligne de boutons sous-estimée, utilisez des remplissages neutres et montrez la couleur de service sur le survol:

```html
<a class="p-x-3 p-y-2 radius-ui bg-surface-container color-on-surface hover:bg-vk" href="…">VK</a>
```

## Limites

- Dans cette version, `bg-fb-messenger` ne remplit pas l'élément. La classe attribue un gradient à `background-color` et le navigateur le rejette.
- `bg-instagram` et `bg-skype` définissent un dégradé au moyen de `background`. Cette propriété raccourcie réinitialise l’image, la taille et la position d’arrière-plan définies par les autres classes.
- Cette famille n'a pas de préfixe de point de rupture. Son préfixe d'état est `hover:`.

## Voir aussi

- [Couleur de fond](/fr/utilities/background/background-color/)
- [Couleur du texte](/fr/utilities/text-formatting/text-color/)
