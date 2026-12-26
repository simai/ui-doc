---
title: "Testi dei componenti"
description: "SF.pageLanguage e SF.pageText determinano la lingua di un nodo e recuperano la traduzione di un testo del componente."
---

# Testi dei componenti

Le etichette, i messaggi e i componenti personalizzati dovrebbero usare la stessa lingua dei componenti del Framework circostanti. `SF.pageLanguage(node)` individua la lingua del nodo. `SF.pageText` recupera la traduzione dal dizionario del componente, tenendo conto dei testi aggiunti dalla pagina con `SF.language.register`.

## Sintassi

```js
const WORDS = {it: {empty: 'Ancora vuoto'}, en: {empty: 'Nothing yet'}};

SF.pageLanguage(node);                         // 'ru'
SF.pageText(WORDS, 'empty', node);             // 'Ancora vuoto'
SF.pageText(WORDS, 'empty', node, 'shop-cart'); // include le traduzioni aggiunte per shop-cart
```

| Funzione | Valore restituito |
|:---|:---|
| `SF.pageLanguage(node)` | Lingua senza regione (`it`, `pt`) del nodo. Cerca il `[lang]` più vicino sotto `<html>`, poi la scelta di `SF.language.use()`, poi `<html lang>`, infine `en`. |
| `SF.pageText(dictionary, key, node, component)` | Testo della chiave `key` nella lingua del nodo. Cerca prima nelle aggiunte per `component` (per impostazione predefinita il tag del nodo) e poi in `dictionary`. Ripete per la lingua senza regione e infine per l’inglese. |

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

Due blocchi con `lang` diversi leggono la stessa chiave dallo stesso dizionario. Il pulsante registra un testo italiano alternativo con `SF.language.register` e il blocco italiano lo visualizza.

:::example {id="guide/functions/page-text" label="Testi dei componenti" preview=sandbox log_console=true}
:::

## Casi particolari

- Quando la chiave manca in tutte le lingue, viene restituita la chiave stessa.
- La ricerca di `lang` attraversa anche lo shadow DOM: il nodo all’interno di un elemento Smart eredita la lingua del blocco che contiene l’elemento.

## Vedi anche

- [Lingua della pagina](/it/guide/functions/text/language/) — scegliere la lingua e registrare le traduzioni.
- [Lingua dell’interfaccia](/it/guide/size-and-type/language/) — ordine di ricerca di un testo.
