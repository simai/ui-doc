---
title: "Spessore del tratto"
description: "Imposta lo spessore del tratto delle figure SVG su una scala da 0 a 10 px."
---

# Spessore del tratto

Le classi da `stroke-0` a `stroke-10` impostano `stroke-width`, lo spessore del tratto. Usale per icone lineari, diagrammi e grafici.

## Esempio

### Scala

Il numero del livello indica lo spessore in pixel con `1rem = 16px`. In questo esempio un pixel del disegno equivale a un pixel dello schermo.

:::example {id="utilities/svg/svg-stroke-width" label="Scala degli spessori"}
:::

### Larghezza dello schermo

Con un prefisso di breakpoint, la classe si applica dalla larghezza indicata in su. Ridimensiona la finestra: il tratto si ispessisce dal breakpoint `md` e ulteriormente da `xl`.

:::example {id="utilities/svg/svg-stroke-width-responsive" label="Spessore in base alla larghezza dello schermo"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `stroke-1` | `stroke-width: var(--sf-line--border)` | — |
| `stroke-2` | `stroke-width: var(--sf-line--indicator)` | — |
| `stroke-3` | `stroke-width: var(--sf-a3)` | — |
| `stroke-4` | `stroke-width: var(--sf-a4)` | — |
| `stroke-5` | `stroke-width: var(--sf-a5)` | — |
| `stroke-6` | `stroke-width: var(--sf-a6)` | — |
| `stroke-7` | `stroke-width: var(--sf-a7)` | — |
| `stroke-8` | `stroke-width: var(--sf-a8)` | — |
| `stroke-9` | `stroke-width: var(--sf-a9)` | — |
| `stroke-10` | `stroke-width: var(--sf-b0)` | — |
| `stroke-0` | `stroke-width: var(--sf-0)` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): breakpoint `sm:`, `md:`, `lg:`, `xl:` e `xxl:`. Nessun prefisso di stato. Esempio: `sm:stroke-1`.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Variabili

Le classi leggono questi token del tema. Modificare un token cambia tutti gli elementi che lo usano, compresi classi, componenti e tema. Impostalo nel tema del progetto. Per l’elenco completo, vedi [Tutti i token](/it/guide/colour/all-tokens/).

| Variabile | Valore predefinito |
|:---|:---|
| `--sf-line--border` | `var(--sf-px)` |
| `--sf-line--indicator` | `calc(2 * var(--sf-px))` |
| `--sf-a3` | `0.1875rem` |
| `--sf-a4` | `0.25rem` |
| `--sf-a5` | `0.3125rem` |
| `--sf-a6` | `0.375rem` |
| `--sf-a7` | `0.4375rem` |
| `--sf-a8` | `0.5rem` |
| `--sf-a9` | `0.5625rem` |
| `--sf-b0` | `0.625rem` |
| `--sf-0` | `0` |

## Utilizzo

### Scala

| Classe | Token | Spessore |
| :--- | :--- | ---: |
| `stroke-0` | `--sf-0` | 0 |
| `stroke-1` … `stroke-9` | `--sf-a1` … `--sf-a9` | 1px … 9px |
| `stroke-10` | `--sf-b0` | 10px |

### Scala del disegno

Lo spessore è espresso in unità CSS ma viene disegnato nelle coordinate dell’SVG. Se `viewBox` ha dimensioni pari alla metà di quelle dell’elemento, il tratto appare due volte più spesso. Un’icona `viewBox="0 0 24 24"` visualizzata a 48 px con `stroke-2` mostra un tratto di 4 px.

```html
<svg class="svg-3 fill-transparent stroke-current stroke-2" viewBox="0 0 24 24" aria-hidden="true">…</svg>
```

## Limiti

- Questa famiglia non prevede prefissi di stato.

## Vedi anche

- [Colore del tratto](/it/utilities/svg/svg-stroke-color/)
- [Estremità del tratto](/it/utilities/svg/svg-stroke-line-cap/)
- [Giunzioni del tratto](/it/utilities/svg/svg-stroke-line-join/)
