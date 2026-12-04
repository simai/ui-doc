---
title: "Numero massimo di righe"
description: "Mostra al massimo il numero di righe indicato, con i puntini di sospensione alla fine dell’ultima riga."
---

# Numero massimo di righe

Le classi `line-clamp-*` mostrano da una a sei righe di testo, nascondono il resto e aggiungono i puntini di sospensione. Usale per le descrizioni nelle schede o negli elenchi quando gli elementi devono avere la stessa altezza.

## Esempio

Lo stesso testo con limiti di riga diversi. `line-clamp-none` elimina il limite.

:::example {id="utilities/typography/line-clamp" label="line-clamp-1 … line-clamp-none"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `line-clamp-1` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | — |
| `line-clamp-2` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | — |
| `line-clamp-3` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | — |
| `line-clamp-4` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 4` | — |
| `line-clamp-5` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 5` | — |
| `line-clamp-6` | `display: -webkit-box; overflow: hidden; -webkit-box-orient: vertical; -webkit-line-clamp: 6` | — |
| `line-clamp-none` | `display: block; overflow: visible; -webkit-box-orient: horizontal; -webkit-line-clamp: unset` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

Applica la classe al blocco di testo. Per una sola riga puoi anche usare `truncate`, che conserva il valore di `display` dell’elemento.

```html
<article class="flex flex-col gap-1">
  <h3 class="line-clamp-2">Nome del prodotto che potrebbe superare le due righe disponibili</h3>
  <p class="line-clamp-3 color-on-surface-variant">Descrizione del prodotto…</p>
</article>
```

## Limitazioni

- La classe imposta `display: -webkit-box` e sostituisce il `display` dell’elemento. Se usi un contenitore flex o grid, avvolgi il testo in un elemento dedicato.
- `line-clamp-none` imposta `display: block`, senza ripristinare il valore originale dell’elemento.
- Il testo nascosto rimane nel markup ed è disponibile alla ricerca nella pagina e agli screen reader. Offri un collegamento o un controllo per leggerlo per intero.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Troncamento del testo](/it/utilities/typography/text-overflow/)
- [A capo del testo](/it/utilities/typography/text-wrap/)
