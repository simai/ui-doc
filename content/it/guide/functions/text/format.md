---
title: "Date, numeri e dimensioni"
description: "SF.format usa Intl per visualizzare date, tempi relativi, numeri, importi e dimensioni dei file nella lingua della pagina."
---

# Date, numeri e dimensioni

`SF.format` mostra una data, «ieri» o «5 minuti fa», un numero, un importo o la dimensione di un file nel formato della lingua corrente. Ad esempio, in italiano si legge «1.234,50 €» e «3 nov 2026», in inglese «1,234.50» e «Nov 3, 2026». La lingua proviene dal nodo accanto al valore: un blocco in inglese su una pagina italiana mostra le date in inglese. I componenti del Framework seguono le stesse regole.

## Sintassi

```js
const {format} = window.SF;
format.date(at, {node});                         // 3 nov 2026
format.date(at, {node, date: 'long', time: 'short'}); // 3 novembre 2026 alle 14:05
format.relativeDay(at, {node});                  // oggi, ieri, venerdì, 27 ottobre
format.relativeTime(at, {node});                 // 5 minuti fa
format.number(1234.5, 'currency-EUR', {node});   // 1.234,50 €
format.fileSize(1468006, {node});                // 1,4 MB
```

Ogni funzione accetta `{locale, node}`. Se specificato, `locale` determina la lingua. Altrimenti viene usata la lingua della pagina per `node` (l’attributo `[lang]` più vicino risalendo il DOM).

| Membro | Funzione |
|:---|:---|
| `date(value, {date, time, intl})` | Data e ora. `date` e `time` accettano `'short'`, `'medium'` (predefinito per la data), `'long'` o `null` per omettere la parte. Con `intl` passi direttamente le opzioni Intl. |
| `relativeDay(value, {now, today, yesterday, tomorrow, weekday, capital})` | Restituisce «oggi», «ieri», «domani», il giorno della settimana entro una settimana o una data. I giorni sono calcolati nel fuso orario del lettore. `weekday: false` omette il nome del giorno, `capital: true` usa la maiuscola iniziale. Personalizza i termini con `today`, `yesterday` e `tomorrow`. |
| `msUntilNextDay(now)` | Millisecondi fino alla mezzanotte locale, quando «oggi» diventa «ieri». |
| `relativeTime(value, {now})` | Tempo relativo, ad esempio «5 minuti fa» o «tra 2 ore». |
| `dayOffset(value, {now})` | Differenza in giorni di calendario: `0` per oggi, `-1` per ieri. |
| `number(value, format, {step, grouping, gap})` | Formatta secondo `number`, `integer`, `decimal-<n>`, `percent`, `compact`, `currency-<CODICE>` o `unit-<unità>`. `grouping: false` disattiva il separatore delle migliaia. |
| `numberOptions(format, step)` | Opzioni Intl corrispondenti al formato indicato. |
| `fileSize(size, {units})` | Dimensione in B, KB, MB o GB. Passa un array `units` per cambiare le etichette. |
| `locale({locale, node})` | Lingua e regione effettivamente usate per formattare il valore. |

## Disponibilità

Nel core, appena eseguito `core.js`.

## Esempio

Lo script presenta gli stessi valori in due blocchi, uno italiano e uno con `lang="en"`. Confronta la notazione di date e importi.

:::example {id="guide/functions/format" label="Date, numeri e dimensioni" preview=sandbox log_console=true}
:::

## Casi particolari

- Se manca un valore (data assente, `NaN` o `null`) viene restituita una stringa vuota. Imposta un segnaposto con `gap`: `format.number(NaN, 'number', {gap: '—'})`.
- Un formato sconosciuto equivale a `number`. Una valuta o un’unità sconosciuta produce un numero ordinario.
- «Oggi» cambia a mezzanotte. Un componente che mostra i giorni imposta un timer a `msUntilNextDay()` più un secondo di margine, quindi ridisegna le etichette.
- Un componente compilato insieme al Framework importa solo le funzioni necessarie da `core/js/format-number.js`, `core/js/format-date.js`, `core/js/format-relative.js` e `core/js/format-file-size.js`. L’importazione non modifica la pagina.

## Vedi anche

- [Lingua dell’interfaccia](/it/guide/size-and-type/language/) — come determinare la lingua di una parte della pagina.
- [Testi dei componenti](/it/guide/functions/text/page-text/) — lingua del nodo e testi localizzati.
