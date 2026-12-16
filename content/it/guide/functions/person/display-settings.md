---
title: "Impostazioni di visualizzazione"
description: "SF.displaySettings applica a tutte le pagine del sito le scelte personali su dimensioni del testo, colori, spaziatura, immagini e movimento."
---

# Impostazioni di visualizzazione

L’utente può aumentare il testo, cambiare schema cromatico, ampliare la spaziatura o disattivare immagini e movimento. `SF.displaySettings` memorizza la scelta nel browser e la applica a tutte le pagine del sito, anche a quelle senza pannello delle impostazioni. Non invia dati al server.

## Sintassi

```js
SF.displaySettings.write({textScale: 150, scheme: 'black-on-white'});
const now = SF.displaySettings.current();                // impostazioni attualmente applicate
const stop = SF.displaySettings.subscribe((settings) => redraw(settings));
SF.displaySettings.reset();                              // aspetto predefinito del sito
```

| Membro | Funzione |
|:---|:---|
| `read()` | Preferenze memorizzate nel browser. In loro assenza restituisce le impostazioni applicate alla pagina. |
| `current()` | Impostazioni attuali lette dagli attributi di `<html>`. |
| `write(settings)` | Salva le preferenze nel browser e le applica subito. Scarta campi e valori sconosciuti. |
| `reset()` | Ripristina l’aspetto predefinito del sito e cancella le preferenze. |
| `subscribe(listener)` | Chiama `listener(settings)` a ogni modifica, anche se proviene da un’altra scheda del sito. Restituisce la funzione per annullare la sottoscrizione. |
| `reducedMotion()` | Restituisce `true` se il dispositivo o l’utente chiede di ridurre il movimento sul sito. |
| `forcedColors()` | Restituisce `true` quando i colori sono imposti dal sistema, ad esempio con i temi a contrasto di Windows. |
| `installSkipLink(doc?)` | Aggiunge il collegamento «Vai al contenuto» se assente. |
| `storageKey` | Chiave di archiviazione nel browser: `sf-display-settings`. |
| `schemes`, `textScales`, `defaults` | Schemi supportati, livelli per il testo e valori predefiniti. |

## Campi

| Campo | Valori | Attributo di `<html>` |
|:---|:---|:---|
| `scheme` | `''` (colori del sito), `black-on-white`, `white-on-black`, `yellow-on-black`, `blue-on-sky`, `brown-on-cream` | `data-sf-scheme` |
| `textScale` | `100`, `125`, `150`, `175`, `200`: percentuali del corpo del testo impostato nel browser | `data-sf-text-scale` |
| `textSpacing` | `normal`, `wide` | `data-sf-text-spacing` |
| `images` | `colour`, `grey`, `hide` | `data-sf-images` |
| `motion` | `system`, `reduce` | `data-sf-motion` |
| `font` | `site`, `sans`, `serif` | `data-sf-font` |
| `links` | `site`, `underline` | `data-sf-links` |

Il valore predefinito non imposta alcun attributo. Gli stili del core leggono gli attributi: se il server li include su `<html>`, la pagina adotta l’aspetto prescelto dal primo rendering. Le preferenze salvate nel browser hanno la precedenza.

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

I pulsanti salvano la scelta con `write()` e «Aspetto predefinito» chiama `reset()`. La riga sotto il testo legge `current()` e il registro mostra le chiamate di `subscribe`. Nel frame di esempio manca l’archiviazione del browser, quindi la scelta dura fino al ricaricamento.

:::example {id="guide/functions/display-settings" label="Impostazioni di visualizzazione da script" preview=sandbox log_console=true}
:::

## Casi particolari

- In ogni pagina con un’area principale e senza un collegamento equivalente, il core inserisce «Vai al contenuto» all’inizio di `<body>`. Per disattivarlo usa `<html data-sf-skip-link="off">`.
- Se il browser impedisce l’archiviazione, la scelta dura fino all’uscita dalla pagina.
- Fino al 1º gennaio 2027 i precedenti nomi degli schemi per ipovedenti (`white`, `black`, `yellow`, `blue`, `green`) vengono ricondotti al nuovo schema più simile e segnalati in `SF.deprecations`.
- Le impostazioni, da sole, non attestano la conformità del sito a uno standard di accessibilità.

## Vedi anche

- [Accessibilità](/it/guide/accessibility/) — funzionalità del Framework, standard e pannello di visualizzazione.
- [Preferenze della vista](/it/guide/functions/person/preferences/) — memorizzare l’aspetto di una tabella o di un elenco.
