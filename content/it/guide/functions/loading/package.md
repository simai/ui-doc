---
title: "API di un set"
description: "SF.package dà accesso alle funzioni dei set di componenti pro, view, chat, mail, editor, effects e chart."
---

# API di un set

I set pro, view, chat, mail, editor, effects e chart si collegano alla pagina separatamente dal Framework. Ognuno può offrire funzioni per gli script. `SF.package('<set>')` restituisce una Promise che si risolve con l’oggetto registrato dal set. La documentazione del set descrive le singole funzioni e i relativi parametri.

## Sintassi

```js
const effects = await SF.package('effects');
```

| Parametro | Funzione |
|:---|:---|
| `name` | Nome del set dichiarato sulla pagina in `data-sf-sets` nello script del core o in `SF_BOOT_CONFIG.packages`. |

La Promise si risolve con l’oggetto delle funzioni passato dal bundle a `SF.RuleLoader.registerPackage(name, {exports})`. Se manca il codice del set, il Loader ne carica l’elemento API.

## Disponibilità

Nel core: puoi chiamare `SF.package` appena termina `core.js`. Se il Loader non è ancora avviato, la chiamata resta in attesa.

## Esempio

Il primo pulsante richiede il set `pro`, dichiarato dalla pagina. Il secondo richiede `chart`, che manca dalla dichiarazione. Il registro mostra le esportazioni del primo set e il messaggio di errore per il secondo.

:::example {id="guide/functions/package" label="API di un set" preview=sandbox log_console=true}
:::

Per dichiarare il set basta una riga nello script del core:

```html
<script src=".../distr/core/js/core.min.js" data-sf-sets="effects"></script>
```

## Casi particolari

- Se il set non è dichiarato, la Promise viene rifiutata con un errore che indica cosa aggiungere: `data-sf-sets="<set>"` sullo script del core oppure `SF_BOOT_CONFIG.packages.<set> = true`.
- Se il set è dichiarato ma non espone le sue funzioni entro dieci secondi, la Promise viene rifiutata con l’errore `gave no exports within 10000 ms`.

## Vedi anche

- [Collegare un set](/it/sets/connect/) — dichiarazioni, versioni e indirizzi dei set.
- [Set di componenti](/it/sets/) — set disponibili e relativa documentazione.
