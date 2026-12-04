---
title: "Stile del contorno"
description: "Imposta un contorno continuo, tratteggiato, punteggiato o doppio, oppure rimuovilo."
---

# Stile del contorno

Le classi `outline-{stile}` impostano `outline-style`, lo stile del contorno esterno. Usale per attivare il tipo di contorno desiderato o per rimuoverlo.

## Esempio

L’etichetta indica la classe di stile. `outline-primary outline-offset-2` imposta colore e distanza.

:::example {id="utilities/outline/outline-style" label="Stili del contorno"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili vengono ricavate dal CSS della distribuzione e aggiornate insieme a esso.

## Utilizzo

| Classe | Linea |
| :--- | :--- |
| `outline-solid` | Continua |
| `outline-dashed` | Tratteggiata |
| `outline-dotted` | Punteggiata |
| `outline-double` | Doppia: le due linee si distinguono a partire da uno spessore di `outline-3` |
| `outline-none` | Nessun contorno |

Lo stile predefinito è `none`. Per disegnare il contorno serve una classe di stile o la classe `outline` del core.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">Area di inserimento</div>
```

## Limiti

- Nella distribuzione `outline-hidden` non ha effetto: `hidden` non è un valore ammesso da `outline-style` e il browser ignora la dichiarazione. Per rimuovere il contorno usa `outline-none`.
- Applicare `outline-none` a un elemento con il focus nasconde l’indicatore visivo. Prima di rimuoverlo, fornisci un altro segnale chiaramente visibile.
- Questa famiglia non prevede prefissi di breakpoint o di stato.

## Vedi anche

- [Spessore del contorno](/it/utilities/outline/outline-width/)
- [Colore del contorno](/it/utilities/outline/outline-color/)
- [Focus](/it/guide/size-and-type/focus/)
