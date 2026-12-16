---
title: "Caricare la base dei componenti Smart"
description: "SF.loadSmartBase e SF.smartBaseReady rendono disponibile la base Smart anche in una pagina che non contiene elementi Smart."
---

# Caricare la base dei componenti Smart

I componenti Smart condividono una base con classe principale, template e lingua della pagina. Di solito la carica il primo elemento Smart. Se uno script ne ha bisogno prima, ad esempio per un componente personalizzato, può chiamare `SF.loadSmartBase()`. `SF.smartBaseReady` segnala quando la base è disponibile indipendentemente da chi l’ha caricata.

## Sintassi

```js
const smart = await SF.loadSmartBase();   // lo stesso oggetto di SF.smart
const same = await SF.smartBaseReady;      // la base, comunque sia stata caricata
```

| Nome | Funzione |
|:---|:---|
| `SF.loadSmartBase()` | Carica la base se manca e si risolve con `SF.smart`. Ripetere la chiamata non scarica nuovamente il codice. |
| `SF.smartBaseReady` | Promise che si risolve con `SF.smart` quando un elemento Smart o `SF.loadSmartBase()` ha caricato la base. Da sola non la carica. |

## Disponibilità

Nel Loader entrambe le API sono disponibili dopo `sf-loader-init`; la base è disponibile dopo il caricamento. Attendi il Loader con [`await SF.ready`](/it/guide/functions/loading/ready/).

## Esempio

Il pulsante carica la base e ne mostra i membri. Entrambe le Promise si risolvono con lo stesso oggetto `SF.smart`.

:::example {id="guide/functions/smart-base" label="Caricamento della base" preview=sandbox log_console=true}
:::

## Casi particolari

- In una pagina priva di elementi Smart, la base non viene caricata automaticamente. Senza `SF.loadSmartBase()` la Promise `SF.smartBaseReady` rimane in attesa.
- Se il caricamento fallisce, `SF.loadSmartBase()` si risolve con `null` e la console mostra l’avviso `smart base load failed`. Verifica il risultato prima di usare `extends`.
- Quando la base è pronta, `window` riceve `sf-smart-base-ready` una volta per pagina. La Promise funziona anche se uno script la attende dopo quell’evento.

## Vedi anche

- [Creare un componente Smart](/it/guide/functions/loading/smart/) — contenuto di `SF.smart` e implementazione di un componente.
- [Caricamento e ambiente condiviso](/it/guide/smart-components/runtime/) — condivisione della base tra i componenti della pagina.
