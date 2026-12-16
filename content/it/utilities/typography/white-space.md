---
title: "Gestione degli spazi bianchi"
description: "Determina se gli spazi e i ritorni a capo del markup vengono conservati e se il testo va a capo."
---

# Gestione degli spazi bianchi

Le classi impostano `white-space`, che determina se gli spazi consecutivi vengono uniti, se i ritorni a capo nel markup vengono conservati e se il testo va a capo al bordo del blocco. Usale per indirizzi, poesie, codice e testo inserito dagli utenti.

## Esempio

Il markup di ogni esempio contiene lo stesso testo con spazi multipli, un ritorno a capo e un rientro sulla seconda riga.

:::example {id="utilities/typography/white-space" label="whitespace-normal, wrap-none, pre, pre-line, pre-wrap"}
:::

## Classi

| Classe | CSS | Valori |
|:---|:---|:---|
| `pre` | `white-space: pre` | — |
| `pre-line` | `white-space: pre-line` | — |
| `pre-wrap` | `white-space: pre-wrap` | — |
| `whitespace-normal` | `white-space: normal` | — |

Per i vecchi nomi delle classi e i relativi sostituti, consulta [Aggiornare un progetto](/it/guide/connection/updating/#nomi-precedenti-delle-classi).

Condizioni ([come funzionano](/it/guide/utilities/conditions/)): nessun prefisso per la larghezza dello schermo o per gli stati.

Le classi e le variabili sono ricavate dal CSS del rilascio e vengono aggiornate insieme a esso.

## Utilizzo

| Classe | Spazi | Ritorni a capo nel markup | A capo al bordo |
|:---|:---|:---|:---|
| `whitespace-normal` | Uniti | Convertiti in uno spazio | Sì |
| `wrap-none` | Uniti | Convertiti in uno spazio | No |
| `pre` | Conservati | Conservati | No |
| `pre-line` | Uniti | Conservati | Sì |
| `pre-wrap` | Conservati | Conservati | Sì |

Per mostrare commenti, indirizzi e altro testo inserito dall’utente, usa `pre-line` o `pre-wrap` per conservare i ritorni a capo:

```html
<p class="pre-line">{{ comment }}</p>
```

## Limitazioni

- `wrap-none` e `pre` impediscono il ritorno a capo, quindi una riga lunga supera il bordo del blocco. Aggiungi lo scorrimento `overflow-auto` oppure il troncamento `truncate`.
- `pre` e `pre-wrap` conservano anche i rientri presenti nel markup. Scrivi il testo a partire dall’inizio della riga.
- La famiglia non prevede prefissi di larghezza o di stato.

## Vedi anche

- [A capo del testo](/it/utilities/typography/text-wrap/)
- [Interruzioni di riga](/it/utilities/typography/word-break/)
- [Troncamento del testo](/it/utilities/typography/text-overflow/)
