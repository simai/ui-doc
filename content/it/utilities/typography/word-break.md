---
title: "Interruzioni di riga"
description: "Consente o impedisce l’interruzione di parole lunghe e collegamenti che non entrano nella riga."
---

# Interruzioni di riga

Queste classi stabiliscono se una parola più larga del blocco può essere spezzata. Usale in colonne strette per collegamenti, indirizzi e-mail, identificatori e altre sequenze lunghe prive di spazi.

## Esempio

Lo stesso testo con un collegamento lungo appare in blocchi della stessa larghezza.

:::example {id="utilities/typography/word-break" label="text-break-normal, text-break-word, text-break-all"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `text-break` | `word-wrap: anywhere` | — |
| `text-break-normal` | `word-wrap: normal; word-break: normal` | — |
| `text-hyphens` | `hyphens: auto` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Comportamento |
|:---|:---|
| `text-break-word` | Spezza una parola solo se non entra per intero nella riga |
| `text-break-all` | Spezza qualsiasi parola a fine riga per riempirla |
| `text-break-normal` | Mantiene le parole intere. Una parola lunga supera il bordo |

Paragrafi, elenchi, tabelle e citazioni interrompono già le parole troppo lunghe per le impostazioni di base del framework. `text-break-normal` annulla l’interruzione e `text-break-word` la attiva per altri elementi:

```html
<span class="text-break-word">https://example.com/catalog/products/super-long-identifier</span>
```

## Limitazioni

- `text-break-all` spezza anche le parole brevi e rende il testo meno leggibile. Riservala a codice e identificatori.
- Le classi non inseriscono trattini. Per la sillabazione servono la proprietà `hyphens` e l’attributo `lang`.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [A capo del testo](/it/utilities/typography/text-wrap/)
- [Gestione degli spazi bianchi](/it/utilities/typography/white-space/)
