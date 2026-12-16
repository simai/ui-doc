---
title: "Gesti tattili"
description: "Specifica i gesti che il browser gestisce direttamente sul touchscreen, come lo scorrimento lungo un asse o lo zoom."
---

# Gesti tattili

Le classi `touch-*` impostano `touch-action`, che indica i gesti gestiti dal browser: scorrimento orizzontale, verticale o zoom con due dita. Gli altri gesti sono disponibili per gli script della pagina. Usa queste classi per mappe, caroselli, aree di disegno e cursori.

## Esempio

Scorri con il dito in direzioni diverse sul riquadro. Puoi usare un touchscreen o l’emulazione touch negli strumenti di sviluppo. La classe non influisce sul mouse.

:::example {id="utilities/interactivity/touch-action" label="touch-auto, touch-pan-x, touch-pan-y, touch-none"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `touch-auto` | `touch-action: auto` | — |
| `touch-none` | `touch-action: none` | — |
| `touch-pan-x` | `touch-action: pan-x` | — |
| `touch-pan-left` | `touch-action: pan-left` | — |
| `touch-pan-right` | `touch-action: pan-right` | — |
| `touch-pan-y` | `touch-action: pan-y` | — |
| `touch-pan-up` | `touch-action: pan-up` | — |
| `touch-pan-down` | `touch-action: pan-down` | — |
| `touch-pinch-zoom` | `touch-action: pinch-zoom` | — |
| `touch-manipulation` | `touch-action: manipulation` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Gesti gestiti dal browser |
| :--- | :--- |
| `touch-auto` | Tutti |
| `touch-none` | Nessuno. I gesti sono gestiti dallo script |
| `touch-pan-x` | Scorrimento orizzontale |
| `touch-pan-y` | Scorrimento verticale |
| `touch-pan-left`, `touch-pan-right` | Scorrimento iniziato verso sinistra o verso destra |
| `touch-pan-up`, `touch-pan-down` | Scorrimento iniziato verso l’alto o verso il basso |
| `touch-pinch-zoom` | Zoom con due dita |
| `touch-manipulation` | Scorrimento e zoom, escluso lo zoom con doppio tocco |

Carosello orizzontale in una pagina con scorrimento verticale:

```html
<div class="touch-pan-y">…diapositive sfogliate dallo script…</div>
```

Mappa o area di disegno in cui tutti i gesti sono gestiti dallo script:

```html
<canvas class="touch-none"></canvas>
```

`touch-manipulation` elimina l’attesa che il browser introduce per distinguere un tocco da un doppio tocco.

## Limitazioni

- Un blocco ampio con `touch-none` impedisce all’utente di scorrere o ingrandire la pagina mentre il dito si trova sul blocco.
- Il supporto per `pan-left`, `pan-right`, `pan-up`, `pan-down` e `pinch-zoom` varia tra i browser. Verifica il comportamento sui dispositivi di destinazione.
- Le classi di questa famiglia non hanno prefissi per la larghezza dello schermo o per gli stati.

## Vedi anche

- [Eventi del puntatore](/it/utilities/forms/pointer-events/)
- [Comportamento durante lo scorrimento](/it/utilities/overscroll/overscroll-behavior/)
