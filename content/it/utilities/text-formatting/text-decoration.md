---
title: "Linee decorative del testo"
description: "Sottolinea, sopralinea o barra il testo, oppure rimuove la linea, per esempio da un collegamento."
---

# Linee decorative del testo

Le classi impostano la linea decorativa del testo: sottolineatura, linea superiore, barratura oppure nessuna linea. Usale per rimuovere la sottolineatura da un collegamento, mostrarla soltanto al passaggio del puntatore o indicare un valore superato.

## Esempio

### Tipi di linea

L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/text-formatting/text-decoration" label="underline, overline, line-through, decoration-none"}
:::

### Stati

Il prefisso mostra la linea solo nello stato indicato. Passa il puntatore sul primo collegamento, sposta il focus sul secondo con Tab e tieni premuto il terzo.

:::example {id="utilities/text-formatting/text-decoration-states" label="hover:, focus: e active:"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `underline` | `text-decoration-line: underline` | — |
| `overline` | `text-decoration-line: overline` | — |
| `line-through` | `text-decoration-line: line-through` | — |
| `decoration-none` | `text-decoration-line: none` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — nessun prefisso; stati — `active:`, `focus:`, `hover:`. Esempio: `active:underline`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

La classe sceglie soltanto la decorazione. Altre classi ne regolano colore, stile, spessore e distanza. Aggiungile a un elemento che ha già una linea:

```html
<a class="decoration-none hover:underline" href="/it/">Documentazione</a>
<p class="underline decoration-wavy decoration-error decoration-2">Parola con un errore</p>
<span class="line-through color-on-surface-variant">1.990 €</span>
```

`decoration-none` rimuove la linea disegnata dall’elemento. Se la linea è disegnata da un antenato, rimuovila sull’antenato stesso.

## Limitazioni

- Le classi `underline`, `overline` e `line-through` non si sommano: ciascuna imposta l’intera proprietà `text-decoration-line`. Prevale l’ultima secondo l’ordine della cascata.
- La sottolineatura rende riconoscibili i collegamenti nel testo. Se la elimini, usa un altro segnale evidente, come il colore insieme alla sottolineatura al passaggio del puntatore e al focus.

## Vedi anche

- [Colore delle linee decorative](/it/utilities/text-formatting/text-decoration-color/)
- [Stile delle linee decorative](/it/utilities/text-formatting/text-decoration-style/)
- [Spessore delle linee decorative](/it/utilities/text-formatting/text-formatting-thickness/)
- [Distanza della sottolineatura](/it/utilities/text-formatting/text-decoration-offset/)
- [Collegamenti](/it/utilities/links/links-formatting/)
