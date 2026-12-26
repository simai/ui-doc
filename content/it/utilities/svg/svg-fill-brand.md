---
title: "Riempimento SVG con colori di marca"
description: "Riempie un’icona SVG con il colore di marca di un social network o di un servizio."
---

# Riempimento SVG con colori di marca

Queste classi impostano `fill` sul colore di marca del servizio, per esempio `fill-telegram`, `fill-vk` o `fill-youtube`. Usale per le icone dei link ai social network.

## Esempio

### Colori

:::example {id="utilities/svg/svg-fill-brand" label="Colori di marca"}
:::

### Al passaggio del puntatore

Passa il puntatore sull’icona neutra per applicare il colore di marca.

:::example {id="utilities/svg/svg-fill-brand-hover" label="hover:fill-* con il colore di marca"}
:::

## Classi

| Classe | CSS | Valori |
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

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:fill-fb`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

### Icona neutra con colore al passaggio del puntatore

Per mantenere discreta una fila di icone social, usa un colore neutro e mostra il colore di marca al passaggio del puntatore:

```html
<a href="https://t.me/…" aria-label="Telegram">
  <svg class="svg-3 fill-on-surface-variant hover:fill-telegram transition" viewBox="0 0 24 24" aria-hidden="true">…</svg>
</a>
```

Per lo sfondo del pulsante social usa le classi dei [colori di marca per gli sfondi](/it/utilities/background/background-color-brand/).

## Limiti

- I colori di marca hanno valori fissi indipendenti dal tema. `fill-tiktok` e `fill-qq` sono neri e `fill-tumblr` è quasi nero: si perdono su uno sfondo scuro. Nel tema scuro aggiungi una superficie di contrasto o usa un colore neutro del tema.
- Se il collegamento contiene soltanto un’icona, assegna al link un nome accessibile con `aria-label`.
- Questa famiglia non prevede prefissi di breakpoint.

## Vedi anche

- [Colore di riempimento](/it/utilities/svg/svg-fill-color/)
- [Colore di marca dello sfondo](/it/utilities/background/background-color-brand/)
