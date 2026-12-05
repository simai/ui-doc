---
title: "Campo di composizione"
description: "Il campo di composizione accetta testo e allegati e invia all’applicazione le richieste di invio e di interruzione della risposta."
---

# Campo di composizione

:badge[sf-chat-composer]{variant=outline scheme=on-surface size=1/2} :badge[1.3.1]{variant=outline scheme=on-surface size=1/2}

Il campo di composizione permette di scrivere un messaggio e allegare file. Il testo si estende fino a otto righe. Premi Invio per inviare e Maiusc+Invio per andare a capo. Il componente verifica i file e comunica la selezione. L’applicazione li carica e decide quali accettare. Usa il componente per assemblare una chat personalizzata. La finestra della chat lo include già.

**Componente del set `chat`.** Il componente è distribuito con [SIMAI Chat](/it/sets/chat/) (`simai/ui-chat`, pacchetto npm `@simai-studio/chat`) e usa la licenza [Pro](/it/sets/licence/). L’esempio e il riferimento in questa pagina usano la release del set caricata dal sito. Il badge indica la versione del componente in quella release. Per le versioni di tutti i componenti vedi [Chat](/it/sets/chat/#release-del-set).

## Esempio

:::example {id="smart-components/chat-composer/overview" label="Campo vuoto con allegati"}
:::

## Markup

Nel markup inserisci il tag con i limiti `maxlength`, `attachments`, `accept`, `max-files` e `max-bytes`. L’applicazione fornisce il testo e le etichette degli allegati tramite le proprietà.

- `placeholder` è il suggerimento mostrato nel campo vuoto. `maxlength` imposta la lunghezza massima.
- `attachments` abilita gli allegati. `accept` elenca le estensioni ammesse separate da virgole. `max-files` e `max-bytes` limitano il numero e le dimensioni dei file.
- `value` contiene il testo del campo. L’attributo imposta il valore iniziale. La proprietà permette di leggere e scrivere il testo come se fosse stato digitato.
- `files` contiene le etichette degli allegati nel formato `[{id, localId, name, bytes, progress, error}]`. Durante il caricamento `progress` varia da 0 a 1. `error` indica un rifiuto del server.

## Varianti

### File

Puoi aggiungere file con il pulsante, trascinandoli o incollandoli. Il campo verifica le estensioni in `accept`, la dimensione rispetto a `max-bytes` e il numero rispetto a `max-files`, tenendo conto dei file già aggiunti. Elenca sotto il campo i file rifiutati e include quelli accettati nell’evento `attach`. Ogni etichetta mostra nome, dimensione, avanzamento, l’eventuale rifiuto del server su una seconda riga e il pulsante «Rimuovi file».

:::example {id="smart-components/chat-composer/files" label="File pronto, in caricamento o rifiutato"}
:::

## Stati

### In attesa della risposta

In attesa di una risposta,  `busy`  trasforma Invia in Stop wait. Premendo Invio con testo nel campo non viene inviato. Un suggerimento sotto il campo spiega perché. Interrompi l’attesa ritorna messa a fuoco sul campo.

:::example {id="smart-components/chat-composer/busy" label="Risposta in corso"}
:::

### Scrittura disabilitata

`disabled`  disabilita l’input, ad esempio in attesa del consenso. L’invio è anche inattivo quando il campo è vuoto, mentre un allegato viene caricato o quando il testo supera  `maxlength`.

:::example {id="smart-components/chat-composer/disabled" label="Campo disabilitato"}
:::

## Utilizzo

### Collegamento

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5" max-bytes="10485760"></sf-chat-composer>
```

### Invio e svuotamento del campo

Il compositore delega i caricamenti all’host. Una volta accettato il messaggio, l’host chiama  `clear()`  per cancellare il compositore. L’azione  `setFiles(files)`  ha lo stesso effetto di assegnare  `files`.

```js
const composer = document.querySelector('sf-chat-composer');
composer.addEventListener('sf-chat-composer-submit', async (event) => {
  event.preventDefault();
  if (await send(event.detail.text, event.detail['attachment-ids'])) composer.clear();
});
composer.addEventListener('sf-chat-composer-attach', (event) => upload(event.detail.files));
composer.addEventListener('sf-chat-composer-detach', (event) => remove(event.detail.id));
composer.files = [{id: 'att_1', name: 'Contratto.pdf', bytes: 48213}];
```

Nell’esempio, l’host simula l’invio di un messaggio dopo un breve ritardo, lo visualizza sopra il campo e chiama  `clear()`. Simula anche il caricamento degli allegati e li restituisce come chip.

:::example {id="smart-components/chat-composer/send" label="Invio e svuotamento del campo" preview=sandbox log="sf-chat-composer-submit sf-chat-composer-attach sf-chat-composer-detach" log_open=true}
:::

### Contatore dei caratteri

Dopo che il testo supera l’80% di  `maxlength`, un numero di caratteri appare sotto il campo. Sopra il limite, il bordo e il contatore diventano rossi e l’invio è disabilitato.

### Aspetto

Variabili pubbliche:  `--sf-chat-composer-background-color`,  `--sf-chat-composer-border-color`,  `--sf-chat-composer-hint-color`  e  `--sf-chat-composer-height`. I chip dei file utilizzano classi della famiglia  `sf-chat-attachment…`.

## Accessibilità

- La radice è  `form`. Il campo è chiamato ”Messaggio” e il numero di caratteri lo descrive. Una regione live annuncia passaggi di soglia invece di ogni battitura.
- Gli errori di convalida dei file e gli errori del server nei chip utilizzano  `role="alert"`. Il suggerimento sotto il campo è una regione live educata.
- Il field container disegna un anello di messa a fuoco solo per gli utenti di tastiera. Sui touchscreen i pulsanti sono 44 px e il suggerimento Enter è nascosto.
- Premendo Invio durante la composizione IME non viene inviato il messaggio.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `chat`  manifesto nella versione  `chat-1b76c55e12c8`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-composer>` |
| Scopo | Un campo per comporre domande e aggiungere allegati. Inserisci le mand e Shift+Enter inserisce una pausa di riga. La composizione IME continua ininterrottamente. Mentre si attende una risposta, il pulsante di invio diventa Stop wait. Il compositore segnala i file all’applicazione, che li carica e restituisce i loro chip tramite  `files`. |
| Contratto | `smart.chat-composer`, versione  `1.3.1` |
| Distribuzione | `chat`  pacchetto ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |

### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `placeholder` — `string`. Il silenzio assume la parola: ”Chiedete qualcosa”.
- `maxlength`   `integer`. Predefinito:  `4000`. Minimo: 1.  `bootstrap.limits.message_chars`.
- `max-files` — `integer`. Predefinito:  `5`. Minimo: 1.
- `max-bytes` — `integer`, di default `0`, valori: da 0.0 – la dimensione non viene verificata.
- `accept` — `string`. Vuoto per impostazione predefinita. Estensioni separate da virgole, ad esempio  `.pdf,.docx`.
- `attachments`   `boolean`. Predefinito:  `false`. Abilita gli allegati.
- `busy`   `boolean`. Default:  `false`. In attesa di una risposta, Send diventa Stop wait.
- `queue` — `boolean`. Default:  `false`. Consente di inviare un messaggio di solo testo durante una risposta. L’applicazione lo attende fino alla fine della risposta. I messaggi con allegati attendono ancora.
- `disabled`   `boolean`. Default:  `false`. Disabilita l’input, ad esempio in attesa del consenso.
- `no-stop`   `boolean`. Default:  `false`. Nasconde il pulsante di arresto durante l’elaborazione quando l’applicazione ne fornisce uno altrove.
- `value` — `string`. Svuotare per impostazione predefinita. Progetto di testo. Impostare la proprietà funziona come digitare e far crescere il campo in modo che si adatti. L’attributo imposta il testo iniziale e la proprietà legge il campo.
- `files` — `array`  di  `object`. Default:  `[]`. Chips nella rappresentazione dell’applicazione. Fornirli tramite la proprietà, l’azione  `set-files`  o un’isola JSON.

### Metodi

- `setFiles(args: object)` — Restituisce  `object`. Imposta i chip come assegnare  `files`  (azione  `set-files` ).
- `clear()` — Restituisce  `object`. Cancella il campo e l’avviso (azione  `clear` ).
- `focus(options?: object)` — Restituisce  `null`. Sposta la messa a fuoco sul campo. L’elemento base si concentra su di esso.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-chat-composer-submit`   `detail`:  `{ text: string, attachmentIds: array }`. Invia richiesta con testo ritagliato e ID dei file pronti. Durante una risposta, possono essere inviati solo messaggi di testo in coda. Annullando l’evento si conserva la notifica.
- `sf-chat-composer-stop` — — Nessun carico utile. L’utente ha selezionato Stop wait.
- `sf-chat-composer-attach`   `detail`:  `{ files: array, rejected: array }`. I file inviati utilizzando il pulsante, trascinano e rilasciano o incollano. Ogni file rifiutato per tipo, dimensione o conteggio include un motivo.
- `sf-chat-composer-detach`   `detail`:  `{ id: any, name?: string }`. L’utente ha selezionato Rimuovi file su un chip.
- `sf-chat-composer-retry`   `detail`:  `{ id: any, name?: string }`. L’utente ha selezionato Riprova su un chip non riuscito. L’host carica nuovamente il file ( `id`  utilizza il chip  `id`, tornando al suo  `localId` ).

### Accessibilità

- Ruolo: forma ( `form` ).
- Nome accessibile: fornito internamente.
- Tasti:  `Enter`,  `Shift+Enter`,  `Tab`.
- Focus: Il campo ha un nome ed è descritto dal numero di caratteri, visibile dopo l’80% del limite. Una linea di stato educata annuncia passaggi di soglia. Un file rifiutato attiva una notifica — alert di ruolo. Invio in attesa di una risposta spiega perché non è stato inviato nulla o, se è abilitata la coda, che il messaggio seguirà la risposta. Interrompi l’attesa per tornare al campo.

### Markup minimo

```html
<sf-chat-composer maxlength="4000" attachments accept=".pdf,.docx" max-files="5"></sf-chat-composer>
```

### Origine

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-composer/rule.js#name=cl-chat-composer`

## Vedi anche

- [Messaggio di chat](/it/sets/chat/chat-message/) — Un singolo messaggio di feed.
- [Finestra di chat](/it/sets/chat/chat-window/) — — La finestra completa che utilizza una porta host.
- [Flusso dei messaggi](/it/smart/content/list-feed/) — Il feed che contiene il messaggio.
