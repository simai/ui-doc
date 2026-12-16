---
title: "Attendere un elemento"
description: "SF.whenDefined attende la definizione di uno o più elementi già presenti nel markup."
---

# Attendere un elemento

Un tag nel markup può essere già presente prima che il Loader ne abbia caricato il codice. `SF.whenDefined` attende la definizione, dopo la quale l’elemento espone proprietà e metodi. Accetta nomi brevi del Framework o nomi completi di elementi dei pacchetti e può attendere più tag insieme.

## Sintassi

```js
const [tag] = await SF.whenDefined('input-date');          // ['sf-input-date']
const tags = await SF.whenDefined(['button', 'dropdown']); // ['sf-button', 'sf-dropdown']
```

| Argomento | Valori accettati |
|:---|:---|
| Tag | Una stringa, un array di stringhe o più stringhe consecutive. Un nome breve (`input-date`) indica il corrispondente elemento Framework (`sf-input-date`). Il nome completo di un elemento di un pacchetto (`shop-catalog`) rimane invariato se dichiarato da una regola del pacchetto. |

La Promise si risolve con un array di nomi completi nello stesso ordine, anche per un solo tag. Senza argomenti si risolve immediatamente con un array vuoto.

## Disponibilità

Nel Loader, dopo `sf-loader-init`, insieme a `SF.Loader`. Attendi [`await SF.ready`](/it/guide/functions/loading/ready/).

## Esempio

La scheda metrica è già nel markup. Appena il Loader la carica, la Promise si risolve e l’esempio ne legge il valore. Il secondo pulsante attende un tag assente dalla pagina: dopo tre secondi il registro segnala che l’attesa continua.

:::example {id="guide/functions/when-defined" label="Attendere un elemento" preview=sandbox log_console=true}
:::

## Casi particolari

- `SF.whenDefined` non avvia il caricamento. Per un tag che non compare nel markup e che nessuno carica, la Promise rimane in attesa. Usa [`SF.Loader.ensure()`](/it/guide/functions/loading/loader/) o [`SF.createAsync()`](/it/guide/functions/loading/create/).
- La definizione precede il rendering. Prima di leggere le dimensioni o il contenuto, attendi `await element.whenRendered()` ([Attendere il rendering](/it/guide/smart-components/page/#attendere-la-definizione-dell-elemento)).
- Se le regole del pacchetto non sono ancora disponibili, vengono attesi entrambi i nomi (`shop-catalog` e `sf-shop-catalog`). Vince il primo definito.
- Per un tag del progetto privo di regola di pacchetto usa `customElements.whenDefined('project-greeting')`. Senza una regola, `SF.whenDefined` tratta il nome come un elemento Framework.

## Vedi anche

- [Come funziona il Loader](/it/guide/connection/loader/#eventi-del-loader) — disponibilità delle API.
- [Nella pagina](/it/guide/smart-components/page/) — proprietà, metodi ed eventi di un elemento Smart.
