---
title: "Dispositivo, layout e puntatore"
description: "SF.device combina il layout phone o desktop, calcolato sullo spazio disponibile, e il puntatore coarse o fine. Consente anche di filtrare le voci tramite devices."
---

# Dispositivo, layout e puntatore

`SF.device` risponde a due domande distinte della guida agli [schermi tattili](/it/guide/size-and-type/touch-screens/). Qual è il **layout** del componente (`phone` o `desktop`)? Qual è il **puntatore** della pagina (`coarse` per un touch senza mouse, oppure `fine`)? Lo stesso oggetto filtra le voci che dichiarano `devices`.

## Sintassi

```js
SF.device.layoutOf(element);          // 'phone' sotto i 600 px disponibili, altrimenti 'desktop'
SF.device.pointer();                  // 'coarse' oppure 'fine'
const stop = SF.device.watchLayout(element, (layout) => redraw(layout));
SF.device.watchPointer((pointer) => redraw(pointer));

SF.device.itemsInLayout(items, 'phone');                   // voci visibili su telefono
SF.device.markDevices(items, {nowrap: ['desktop']});       // associazioni proprie del componente
```

| Membro | Funzione |
|:---|:---|
| `PHONE_BELOW` | `600`: sotto questa larghezza disponibile in pixel il componente usa il layout `phone`. |
| `LAYOUTS` | `['phone', 'desktop']`: nomi dei layout. |
| `COARSE_QUERY` | Media query per il puntatore impreciso: `(pointer: coarse) and (not (any-pointer: fine))`. |
| `layoutOf(target)` | Per un elemento misura il contenitore, per un numero usa la larghezza fornita. Restituisce invariati i valori `phone` e `desktop`. |
| `layoutOfWidth(width)` | Layout corrispondente a una larghezza. Per `0` o larghezza assente, ad esempio prima del layout, restituisce `desktop`. |
| `layoutPlace(element)` | Contenitore dimensionale: l’elemento stesso o il primo antenato con `container-type`, anche oltre uno shadow root. In assenza restituisce `null` per la pagina. |
| `watchLayout(element, callback)` | Chiama `callback(layout)` ai cambiamenti di layout, senza chiamata iniziale. Restituisce `stop()`. |
| `pointer()` | Restituisce `'coarse'` se è soddisfatta `COARSE_QUERY`, altrimenti `'fine'`. |
| `watchPointer(callback)` | Chiama `callback(pointer)` ai cambiamenti di puntatore. Restituisce `stop()`. |
| `devicesOf(item)` | Layout associati alla voce. `devices` accetta un array o una stringa con nomi separati da spazi. I nomi sconosciuti vengono scartati. `null` indica una voce sempre visibile. |
| `inLayout(item, layout)` | Indica se la voce è visibile nel layout. |
| `itemsInLayout(items, layout, {options})` | Filtra le voci per layout, compresi gli `items` annidati e, con `options: true`, le `options`. Mantiene inalterati i dati di origine. |
| `markDevices(items, marks)` | Applica le associazioni del componente `{id: ['desktop']}` (oggetto o `Map`) solo alle voci senza `devices`, anche annidate. Le indicazioni dell’autore hanno la precedenza. Restituisce nuove voci. |

## Disponibilità

Nel core, appena eseguito `core.js`. Nelle versioni precedenti a `core.runtime` 1.69.0 l’oggetto manca. Per supportarle verifica `window.SF?.device`.

## Esempio

Usa i pulsanti per impostare la larghezza del contenitore a 320, 480 o 720 pixel. Quando la larghezza effettiva raggiunge 600 pixel, il layout passa da `phone` a `desktop`. Su un dispositivo touch senza mouse, l’indicatore del puntatore mostra `coarse`.

:::example {id="guide/functions/device" label="Layout e puntatore" preview=sandbox log_console=true}
:::

## Casi particolari

- Il layout segue lo spazio del componente. Una colonna laterale stretta su una pagina larga genera il layout `phone`.
- Un host che conosce il proprio layout può passarlo come stringa, come fa l’attributo `device` delle [impostazioni](/it/smart/navigation/settings/#telefono-e-computer).
- Il modulo non mantiene stato. Anche la copia inclusa nel bundle di un set dà lo stesso risultato del core.

## Vedi anche

- [Schermi tattili](/it/guide/size-and-type/touch-screens/) — regole alla base dei termini.
- [Pressione prolungata](/it/guide/functions/screen/long-press/) — `SF.longPress`.
- [Breakpoint](/it/guide/functions/screen/breakpoints/) — soglie di larghezza della finestra negli script.
