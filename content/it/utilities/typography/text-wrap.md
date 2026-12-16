---
title: "A capo del testo"
description: "Controlla l’andata a capo, bilancia le righe dei titoli e migliora la leggibilità dei paragrafi."
---

# A capo del testo

Queste classi regolano come il browser distribuisce il testo sulle righe. Usa `text-balance` per titoli con righe di lunghezza simile, `text-pretty` per evitare un’unica parola sull’ultima riga di un paragrafo e `text-nowrap` per mantenere il testo su una sola riga.

## Esempio

L’etichetta sopra ogni esempio indica la classe applicata. Le classi non inseriscono caratteri di fine riga e non modificano il testo copiato.

:::example {id="utilities/typography/text-wrap" label="text-wrap, text-balance, text-pretty, text-nowrap"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `text-wrap` | `text-wrap: wrap` | — |
| `text-nowrap` | `text-wrap: nowrap` | — |
| `text-balance` | `text-wrap: balance` | — |
| `text-pretty` | `text-wrap: pretty` | — |

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Utilizzo |
|:---|:---|
| `text-wrap` | Normale ritorno a capo alla larghezza del blocco |
| `text-balance` | Titoli brevi e introduzioni su più righe |
| `text-pretty` | Paragrafi |
| `text-nowrap` | Pulsanti, etichette, comandi e righe di codice |

```html
<h2 class="text-balance">Un titolo lungo che occupa più righe</h2>
<p class="text-pretty">Un paragrafo con l’ultima riga ben distribuita…</p>
<code class="text-nowrap overflow-auto">npm run build -- --configuration production</code>
```

Per una riga con `text-nowrap` gestisci l’overflow con lo scorrimento `overflow-auto` o il troncamento `truncate`.

## Limitazioni

- I browser applicano `text-balance` solo a blocchi che occupano poche righe. Non bilanciano i testi lunghi.
- `text-balance` e `text-pretty` funzionano nei browser che le supportano. Negli altri il testo va a capo normalmente.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [Gestione degli spazi bianchi](/it/utilities/typography/white-space/)
- [Interruzioni di riga](/it/utilities/typography/word-break/)
- [Troncamento del testo](/it/utilities/typography/text-overflow/)
