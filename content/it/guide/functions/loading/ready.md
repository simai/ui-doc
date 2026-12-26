---
title: "Disponibilità del Loader"
description: "SF.ready espone una Promise per l’avvio del Loader e richiama una funzione quando Loader e documento sono pronti."
---

# Disponibilità del Loader

Con `SF.ready` lo script sa quando il Loader è avviato e rende disponibili `SF.Loader`, `SF.create`, `SF.whenDefined`, `SF.loadSmartBase` e le altre API di quel livello. Puoi attenderlo come Promise o passargli una funzione. Il risultato è lo stesso sia che il Loader si avvii prima dello script sia che si avvii dopo.

## Sintassi

```js
const SF = await window.SF.ready;      // window.SF con il Loader avviato
window.SF.ready((SF) => { /* … */ });  // esegue la funzione quando tutto è pronto
```

| Forma | Funzione |
|:---|:---|
| `await SF.ready`, `SF.ready.then(fn)` | Si risolve con `window.SF` quando il Loader ha emesso `sf-loader-init`. La Promise non viene mai rifiutata. |
| `SF.ready(fn)` | Chiama `fn(window.SF)` una volta avviato il Loader e analizzato il documento. Se entrambi sono pronti la esegue subito, nella stessa chiamata. |
| `window.SF_ON_READY.push(fn)` | Per uno script posto prima di `core.js`: accoda la funzione e la esegue nello stesso momento di `SF.ready`. |

## Disponibilità

Il core espone `SF.ready` in `window.SF` appena termina `core.js`, prima dello script successivo. La pagina conserva la stessa istanza anche se carica un secondo `core.js` o il bundle di un componente.

## Esempio

L’esempio attende il Loader all’avvio e ripete la richiesta alla pressione del pulsante. La seconda risposta è immediata perché il Loader è già pronto.

:::example {id="guide/functions/ready" label="Disponibilità del Loader" preview=sandbox log_console=true}
:::

Uno script caricato prima di `core.js` può accodare la propria funzione:

```html
<script>
  (window.SF_ON_READY = window.SF_ON_READY || []).push((SF) => SF.loadSmartBase());
</script>
<script src=".../distr/core/js/core.js"></script>
```

## Casi particolari

- Un gestore di `sf-loader-init` registrato dopo l’evento non verrà eseguito. Attendi `SF.ready` per gestire anche questo caso.
- `SF.ready` non attende i componenti o la base Smart. Per un elemento vedi [Attendere un elemento](/it/guide/functions/loading/when-defined/), per la base [`SF.loadSmartBase()`](/it/guide/functions/loading/smart-base/).

## Vedi anche

- [Come funziona il Loader](/it/guide/connection/loader/#eventi-del-loader) — eventi e ordine di disponibilità delle API.
- [Caricamento su richiesta](/it/guide/functions/loading/loader/) — operazioni disponibili in `SF.Loader`.
