---
title: "Caricamento su richiesta"
description: "SF.Loader carica un elemento assente dal markup, attende i componenti basati sulle classi e osserva il contenuto generato da un elemento."
---

# Caricamento su richiesta

Il Loader trova i componenti nel markup e ne carica il codice. Usa `SF.Loader` per precaricare un elemento creato in seguito dallo script, come un menu o un editor in una finestra, e sapere se è disponibile. Puoi anche ottenere l’oggetto di un componente basato sulle classi appena viene registrato e far osservare al Loader un blocco nel quale un elemento genera il contenuto.

## Sintassi

```js
const {ready, missing} = await SF.Loader.ensure(['input-date', 'sf-dropdown'], {timeout: 3000});
SF.Loader.ready('Inputs', (Inputs) => { /* classe o oggetto del componente */ });
SF.Loader.ensurePlugin('toast');
const stop = SF.Loader.watch(panel);
SF.Loader.preloadIcons([{icon: 'mail'}]);
```

| Membro | Funzione |
|:---|:---|
| `ensure(tags, {timeout})` | Carica il codice dei tag indicati da una stringa o da un array. Il nome breve `input-date` indica `sf-input-date`. Si risolve con `{ready, missing}`, distinguendo tag definiti e mancanti. Attende fino a `timeout` millisecondi (3000 per impostazione predefinita, `Infinity` per attendere senza limite). Non viene mai rifiutata. Un tag già definito non comporta altro lavoro. |
| `ready(name, callback)` | Chiama `callback` con la classe o l’oggetto del componente basato sulle classi alla registrazione, o subito se già registrato. Il nome nel registro (`Inputs`, `Toast`) può differire da quello dell’oggetto (`SF.Input`). Non avvia il caricamento. |
| `ensurePlugin(name)` | Carica la regola di un componente o di un’utilità per nome, come se il Loader avesse trovato la classe nel markup. Restituisce `false` se la regola manca. |
| `watch(root)` | Osserva un blocco in cui un elemento genera il contenuto, ad esempio una finestra in fondo a `body`. I componenti aggiunti in seguito vengono caricati come nel resto della pagina. Restituisce la funzione che interrompe l’osservazione. |
| `unwatch(root)` | Rimuove l’osservazione impostata da `watch`. |
| `preloadIcons(entries)` | Include nella prima richiesta del font le icone che il componente scopre solo durante l’esecuzione. Vedi [Icone](/it/components/content/icons/#javascript). |
| `theme`, `themePreference`, `setTheme`, `changeTheme` | Gestiscono il [tema della pagina](/it/guide/functions/actions/theme/). |
| `clearCache()` | Cancella dal browser gli elenchi di regole salvati. Il prossimo caricamento li ricostruisce. |
| `smartPath`, `minified` | Indirizzo della cartella dei componenti Smart della distribuzione e indicatore dell’uso di file minimizzati. |

`registerComponent` ed `ensureSmartElementLoaded` sono destinati ai componenti e al Loader. La pagina non deve chiamarli.

## Disponibilità

`SF.Loader` compare all’avvio del Loader, dopo l’evento `sf-loader-init`. Attendi [`await SF.ready`](/it/guide/functions/loading/ready/).

## Esempio

Il pulsante richiede un campo quantità assente dalla pagina e un tag inesistente. Il registro distingue i tag definiti da quelli mancanti e il campo compare sotto il pulsante.

:::example {id="guide/functions/loader" label="Caricamento su richiesta" preview=sandbox log_console=true}
:::

## Casi particolari

- `ensure` non genera un’eccezione: i tag privi di regola o non caricati entro la scadenza finiscono in `missing`. Mostra quelli disponibili e un’alternativa per gli altri.
- Per un elemento già presente nel markup, il Loader effettua il caricamento automaticamente. Vedi [Attendere un elemento](/it/guide/functions/loading/when-defined/).
- Senza `watch`, un elemento generato in seguito dentro un blocco esterno può rimanere indefinito. Il Loader analizza la pagina, ma non necessariamente il contenuto generato da ogni elemento.

## Vedi anche

- [Come funziona il Loader](/it/guide/connection/loader/) — regole di caricamento, dipendenze e cache.
- [Creare un elemento](/it/guide/functions/loading/create/) — creazione e attesa di un elemento.
