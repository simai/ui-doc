---
title: "Stile del divisore"
description: "Imposta lo stile delle linee tra elementi adiacenti di un contenitore: continuo, tratteggiato, punteggiato o doppio."
---

# Stile del divisore

Applica `divider-{stile}` al contenitore per cambiare lo stile delle linee disegnate dalle classi di [spessore del divisore](/it/utilities/divider/divider-width/). Puoi ottenere linee tratteggiate, punteggiate o doppie. Usa `divider-none` per rimuoverle.

## Esempio

Gli elenchi usano `divider-y-3 divider-outline`. L’etichetta indica la classe di stile.

:::example {id="utilities/divider/divider-style" label="Stili del divisore"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `divide-solid` (`.divide-solid > :not([hidden]) ~ :not([hidden])`) | `border-style: solid` | — |
| `divide-dashed` (`.divide-dashed > :not([hidden]) ~ :not([hidden])`) | `border-style: dashed` | — |
| `divide-dotted` (`.divide-dotted > :not([hidden]) ~ :not([hidden])`) | `border-style: dotted` | — |
| `divide-double` (`.divide-double > :not([hidden]) ~ :not([hidden])`) | `border-style: double` | — |
| `divide-none` (`.divide-none > :not([hidden]) ~ :not([hidden])`) | `border-style: none` | — |
| `divide-hidden` (`.divide-hidden > :not([hidden]) ~ :not([hidden])`) | `border-style: hidden !important` | — |

Per i nomi precedenti delle classi di questo modulo e le relative sostituzioni, vedi [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

| Classe | Linea |
| :--- | :--- |
| `divider-solid` | Continua (stile predefinito) |
| `divider-dashed` | Tratteggiata |
| `divider-dotted` | Punteggiata |
| `divider-double` | Doppia: le due linee si distinguono a partire da uno spessore di `divider-y-3` |
| `divider-none`, `divider-hidden` | Nessuna linea |

`divider-none` rimuove le linee, per esempio da un elenco annidato che ha ricevuto le classi del divisore da un template condiviso:

```html
<ul class="flex flex-col divider-y-1 divider-outline-variant divider-none">…</ul>
```

Ogni classe ha un alias con `divide-` al posto di `divider-`. Nel markup usa `divider-`.

## Limiti

- `divider-hidden` usa `!important` e ha la precedenza su qualsiasi altro stile di linea.
- Questa famiglia non prevede prefissi di breakpoint o di stato.

## Vedi anche

- [Spessore del divisore](/it/utilities/divider/divider-width/)
- [Colore del divisore](/it/utilities/divider/divider-color/)
- [Stile del bordo](/it/utilities/border/border-style/)
