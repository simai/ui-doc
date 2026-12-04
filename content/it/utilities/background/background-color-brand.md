---
title: "Colori di sfondo dei marchi"
description: "Applica il colore di un social network o di un servizio ai pulsanti di condivisione e ai collegamenti ai profili."
---

# Colori di sfondo dei marchi

Le classi `bg-{servizio}` applicano il colore distintivo di un social network o di un servizio di messaggistica. Usale per i pulsanti di condivisione e i collegamenti ai profili quando è più importante riconoscere il servizio che seguire il colore del tema.

## Esempio

### Colori dei servizi

Sotto ogni esempio trovi la classe che ne imposta il colore.

:::example {id="utilities/background/background-color-brand" label="Colori dei marchi"}
:::

### Colore al passaggio del puntatore

Con il prefisso `hover:` il colore del servizio appare soltanto al passaggio del puntatore.

:::example {id="utilities/background/background-color-brand-hover" label="hover:bg-whatsapp e hover:bg-telegram"}
:::

## Classi

| Classe | CSS | Valori |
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

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo. Stati: `hover:`. Esempio: `hover:bg-fb`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-outline-variant` | `light-dark(var(--sf-neutral-50--alfa-24), var(--sf-neutral-90--alfa-24))` |

## Utilizzo

Il colore del marchio non cambia con il tema. Scegli il colore del testo e dell’icona verificandone il contrasto. Su colori chiari (`bg-snapchat`, `bg-qzone`) serve testo scuro, sugli altri testo chiaro.

```html
<a class="inline-flex items-center gap-1 p-x-3 p-y-2 radius-ui bg-telegram color-on-surface-inverse-fixed"
   href="https://t.me/share/url?url=…">Telegram</a>
```

Per mantenere discreta una fila di pulsanti, usa uno sfondo neutro e mostra il colore del servizio soltanto al passaggio del puntatore:

```html
<a class="p-x-3 p-y-2 radius-ui bg-surface-container color-on-surface hover:bg-vk" href="…">VK</a>
```

## Limiti

- In questo rilascio `bg-fb-messenger` non colora l’elemento: la classe assegna un gradiente alla proprietà `background-color` e il browser scarta il valore.
- `bg-instagram` e `bg-skype` impostano un gradiente tramite `background`. La classe azzera quindi immagine di sfondo, dimensione e posizione definite da altre classi.
- Questa famiglia non ha prefissi di breakpoint. L’unico prefisso di stato è `hover:`.

## Vedi anche

- [Colore di sfondo](/it/utilities/background/background-color/)
- [Colore del testo](/it/utilities/text-formatting/text-color/)
