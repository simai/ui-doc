---
title: "Couleurs de remplissage SVG des marques"
description: "Remplissez une icône SVG avec une couleur de marque de réseau social ou de service."
---

# Couleurs de remplissage SVG des marques

Ces classes définissent `fill` à une couleur de marque de service, comme `fill-telegram`, `fill-vk`, ou `fill-youtube`. Utilisez-les pour les icônes de liens sociaux.

## Exemple

### Couleurs

:::example {id="utilities/svg/svg-fill-brand" label="Couleurs de la marque"}
:::

### Au survol

Passez sur une icône pour passer d'une couleur neutre à sa couleur de marque.

:::example {id="utilities/svg/svg-fill-brand-hover" label="Couleur de marque avec hover:fill-*"}
:::

## Classes

| Classe | CSS | Valeurs |
|:---|:---|:---|
| `fill-fb` | `fill: #2B74E1` | — |
| `fill-youtube` | `fill: #F60D00` | — |
| `fill-whatsapp` | `fill: #30B944` | — |
| `fill-wechat` | `fill: #2CAD19` | — |
| `fill-tiktok` | `fill: #000000` | — |
| `fill-sinaweibo` | `fill: #E32429` | — |
| `fill-qq` | `fill: #000000` | — |
| `fill-telegram` | `fill: #36A7E7` | — |
| `fill-snapchat` | `fill: #FDFC02` | — |
| `fill-kuaishou` | `fill: #F74908` | — |
| `fill-qzone` | `fill: #FACE00` | — |
| `fill-pinterest` | `fill: #CD0900` | — |
| `fill-twitter` | `fill: #349AEF` | — |
| `fill-reddit` | `fill: #F74502` | — |
| `fill-quora` | `fill: #B92C26` | — |
| `fill-msteams` | `fill: #2C3794` | — |
| `fill-linkedin` | `fill: #2466C2` | — |
| `fill-vk` | `fill: #0077FF` | — |
| `fill-viber` | `fill: #7360F2` | — |
| `fill-vimeo` | `fill: #1AB7EA` | — |
| `fill-ok` | `fill: #EE8208` | — |
| `fill-tumblr` | `fill: #001935` | — |
| `fill-behance` | `fill: #0057FF` | — |
| `fill-soundcloud` | `fill: #FF5500` | — |

[Conditions](/fr/guide/utilities/conditions/) : préfixes de largeur : aucun; préfixes d’état : `hover:`. Exemple : `hover:fill-fb`.

Les classes et les variables proviennent de la feuille CSS de la version distribuée. Elles sont mises à jour à chaque version.

## Utilisation

### Icône neutre avec couleur de marque au survol

Gardez une rangée d'icônes sociales neutres au repos et montrez chaque couleur de marque sur le survol:

```html
<a href="https://t.me/…" aria-label="Télégramme">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Utilisez les classes [couleur de fond de marque](/fr/utilities/background/background-color-brand/) pour le fond d'un bouton social.

## Limites

- Les couleurs de la marque utilisent des valeurs fixes sur différents thèmes. `fill-tiktok` et `fill-qq` sont noires et `fill-tumblr` est presque noire. Sur les surfaces sombres, donner à l'icône un fond contrastant ou un rôle thématique neutre afin qu'elle reste visible.
- Donnez un lien uniquement icônes un nom accessible en utilisant `aria-label` sur le lien.
- Cette famille n'a pas de préfixes de largeur.

## Voir aussi

- [Couleur de remplissage](/fr/utilities/svg/svg-fill-color/)
- [Couleur de fond de la marque](/fr/utilities/background/background-color-brand/)
