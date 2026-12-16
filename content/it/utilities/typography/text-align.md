---
title: "Allineamento del testo"
description: "Allinea il testo all’inizio, al centro o alla fine della riga oppure lo giustifica."
---

# Allineamento del testo

Le classi allineano le righe di testo all’interno del blocco. `text-start` e `text-end` seguono la direzione di scrittura: in un documento da destra a sinistra la riga inizia a destra. Preferiscile agli allineamenti fisici sinistro e destro.

## Esempio

### Valori

L’etichetta sopra ogni esempio indica la classe applicata.

:::example {id="utilities/typography/text-align" label="text-start, text-center, text-end, text-justify"}
:::

### Direzione di scrittura

La stessa classe su un blocco con scrittura da sinistra a destra e su uno da destra a sinistra.

:::example {id="utilities/typography/text-align-direction" label="text-start e text-end con dir=ltr e dir=rtl"}
:::

### Larghezza dello schermo

Ridimensiona la finestra. Dalla larghezza `md` in poi il testo si allinea all’inizio della riga.

:::example {id="utilities/typography/text-align-responsive" label="text-center md:text-start"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `text-start` | `text-align: start` | — |
| `text-center` | `text-align: center` | — |
| `text-end` | `text-align: end` | — |
| `text-justify` | `text-align: justify` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): larghezza dello schermo — `sm:`, `md:`, `lg:`, `xl:`, `xxl:`; stati — nessun prefisso. Esempio: `sm:text-start`.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

L’allineamento interessa il contenuto in linea del blocco: testo, collegamenti, icone ed elementi inline-block. Per spostare il blocco stesso usa flex o i margini.

```html
<td class="text-end num-tabular">1 204,50</td>
<p class="text-center md:text-start">Didascalia sotto la scheda</p>
```

Allinea i numeri in tabella alla fine della riga e aggiungi `num-tabular` per allineare le cifre per posizione.

## Limitazioni

- `text-justify` dilata gli spazi tra le parole. Nelle colonne strette o in assenza di sillabazione (`hyphens`) può lasciare vuoti evidenti.
- I testi lunghi centrati si leggono con difficoltà. Riserva `text-center` a titoli ed etichette brevi.

## Vedi anche

- [Direzione di scrittura](/it/guide/size-and-type/directions/)
- [Varianti delle cifre](/it/utilities/typography/font-variant-numeric/)
