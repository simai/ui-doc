---
title: "Elenco delle conversazioni"
description: "Come mostrare le conversazioni disponibili, indicare quella aperta e comunicare la selezione all’applicazione."
---

# Elenco delle conversazioni

:badge[sf-chat-threads]{variant=outline scheme=on-surface size=1/2} :badge[2.0.5]{variant=outline scheme=on-surface size=1/2}

L’elenco mostra le conversazioni con assistenti o altre persone, a partire dalle più recenti. Raggruppa le conversazioni per data dell’ultima modifica, contrassegna quella aperta e consente di rinominarla o archiviarla direttamente. Quando si raggiunge la fine dell’elenco, chiede la pagina successiva. L’applicazione fornisce le conversazioni. Posiziona l’elenco nella colonna laterale della chat.

**Componente del set `chat`.** Il componente è distribuito con [SIMAI Chat](/it/sets/chat/) (`simai/ui-chat`, pacchetto npm `@simai-studio/chat`) e usa la licenza [Pro](/it/sets/licence/). L’esempio e il riferimento in questa pagina usano la release del set caricata dal sito. Il badge indica la versione del componente in quella release. Per le versioni di tutti i componenti vedi [Chat](/it/sets/chat/#release-del-set).

## Esempio

:::example {id="smart-components/thread-list/overview" label="Conversazioni per giorno, con la seconda aperta"}
:::

## Markup

Aggiungere l’elemento nel markup. Fornire conversazioni da uno script utilizzando  `setThreads()`.

- Una conversazione ha la forma  `{id, title, updated_at, archived, caption, unread, avatar}`.  `caption`  è la riga sotto il suo titolo, come il nome del partner o l’ultimo messaggio.  `unread`  è il conteggio non letto e  `avatar`  è  `{image_url, text}`.
- `selected`  identifica la conversazione aperta. L’elenco lascia all’applicazione di aprire una conversazione dopo  `sf-chat-threads-open`  e assegnare  `selected`.
- Usa lo slot  `footer`  per il contenuto sotto l’elenco.

## Varianti

### Senza gruppi

Utilizzare  `group-by="none"`  per un singolo elenco senza intestazioni di oggi, ieri o precedenti, ad esempio nelle conversazioni tra persone in cui l’ultimo messaggio è più importante. Usare  `no-archive`  per rimuovere l’archivio,  `no-create`  per rimuovere il nuovo pulsante di conversazione e  `no-manage`  per rimuovere le azioni di riga.

:::example {id="smart-components/thread-list/ungrouped" label="Chat in un unico elenco, senza archivio"}
:::

## Stati

### Caricamento

Mentre la prima pagina viene caricata,  `setLoading(true)`  visualizza uno scheletro di elenco e contrassegna l’elenco occupato.

:::example {id="smart-components/thread-list/state-loading" label="Prima pagina in caricamento"}
:::

### Nessun elemento

Quando non ci sono conversazioni, la lista dice così e offre di avviarne una.

:::example {id="smart-components/thread-list/state-empty" label="Ancora nessuna conversazione"}
:::

## Utilizzo

### Dati ed eventi

Utilizzare  `setThreads()`,  `appendThreads()`,  `upsert()`  e  `removeThread()`  per aggiornare l’elenco. Usare  `setStatus()`  per sostituirlo con un messaggio, ad esempio un errore. Le interazioni utente emettono i seguenti eventi.

- `sf-chat-threads-open` — `{id}`. L’utente apre una conversazione.
- `sf-chat-threads-create` — Nuova conversazione.
- `sf-chat-threads-rename`   `{id, title}`. La conversazione è stata rinominata in linea.
- `sf-chat-threads-archive`  e  `sf-chat-threads-restore`   `{ids, id}`.
- `sf-chat-threads-apply`   `{action, id}`. Un’azione di applicazione personalizzata dalla proprietà  `actions`.
- `sf-chat-threads-load-more` — La fine della lista è stata visualizzata mentre  `has-more`  è stata impostata. Se la pagina successiva non riesce a caricarsi, chiamare  `moreFailed()`.
- `sf-chat-threads-toggle` — `{archived}`. Navigare verso o dall’archivio.

```js
const list = document.querySelector('sf-chat-threads');
list.setThreads(await api.threads(), {hasMore: true});
list.addEventListener('sf-chat-threads-open', (event) => {
  openConversation(event.detail.id);
  list.selected = event.detail.id;
});
list.addEventListener('sf-chat-threads-load-more', async () => {
  try {
    const page = await api.threads({after: cursor});
    list.appendThreads(page.items, {hasMore: page.hasMore});
  } catch {
    list.moreFailed();
  }
});
```

### Avatar della riga

In `avatar`, `shape` ammette `circle` (predefinito, una persona) o `square` (gruppo o canale). `icon` indica l’icona del Framework da usare al posto delle iniziali, ad esempio per canali, agenti e bot. L’immagine `image-url` ha la precedenza sull’icona. Se manca `avatar` viene omessa anche la relativa colonna: in un elenco di sole conversazioni con l’IA non rimane uno spazio vuoto a sinistra. Le iniziali assumono un colore tenue in base al titolo (`sf-avatar` `hue="auto"`, vedi [Colore delle iniziali](/it/smart/content/avatar/#colore-delle-iniziali)). Allo stesso titolo corrisponde sempre lo stesso colore. `activity` (`running`, `waiting`, `done`, `stopped`, `failed`) indica lo stato del lavoro tramite un piccolo `sf-badge` nella riga, con il nome accessibile corrispondente. Le conversazioni fissate (`pinned: true`) appaiono in alto sotto «Conversazioni fissate» (`pinned`) con l’indicazione «Fissata» (`pinned-text`). Senza gruppi (`group-by="none"`) appaiono semplicemente per prime. L’applicazione offre i comandi in `actions` (`{id: "pin", text: "Fissa"}`), riceve `sf-chat-threads-apply` e restituisce il record con `pinned` aggiornato. L’elenco include solo le conversazioni del tipo visualizzato: quelle archiviate con `archived`, le altre in sua assenza. La rinomina limita il titolo a 120 caratteri.

## Accessibilità

- L’elenco è una regione di navigazione con una fermata  `Tab`. Usa  `↑`,  `↓`,  `Home`  e  `End`  per spostarti tra le conversazioni e  `Enter`  o  `Space`  per aprirne una.
- La conversazione aperta ha  `aria-current="page"`.
- `F2`  inizia a rinominare.  `Enter`  salva e  `Escape`  annulla.  `Shift+F10`  o il tasto Menu apre le azioni di riga.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `chat`  manifesto nella versione  `chat-1b76c55e12c8`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-threads>` |
| Scopo | Contrassegna la conversazione aperta, supporta la ridenominazione in linea, fornisce azioni di archivio e di riga attraverso il menu Framework, utilizza una fermata di scheda e richiede un’altra pagina quando la fine diventa visibile. |
| Contratto | `smart.chat-threads`, versione  `2.0.5` |
| Distribuzione | `chat`  pacchetto ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |
| Placeholder prima che lo script venga caricato | Il server scrive  `data-sf-skeleton="rows"`  e rende il proprio scheletro mentre i dati vengono caricati (vedi  [Spazio riservato prima del caricamento del codice](/it/guide/smart-components/first-paint/#spazio-riservato-prima-del-caricamento-del-codice) ). |

### Attributi

- `template`   `string`. Default:  `default`. Valori:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `has-more`   `boolean`. Default:  `false`. Indica che è disponibile un’altra pagina. L’elenco lo richiede quando la fine diventa visibile.
- `archived`   `boolean`. Default:  `false`. Vista archivio. Offre un modo per tornare indietro, mostra Ripristina anziché Archivio e omette una nuova conversazione.
- `no-create` — `boolean`. Predefinito:  `false`. Nasconde il pulsante Nuova conversazione.
- `no-manage`   `boolean`. Default:  `false`. Disabilita le azioni di riga, inclusi il menu e F2.
- `no-archive`   `boolean`. Default:  `false`. Nasconde il collegamento dell’archivio e l’azione della riga di archivio.
- `group-by`   `string`. Default:  `day`. Valori:  `day`,  `none`.  `day`  gruppi di  `updated-at`  nel fuso orario del lettore, utilizzando Oggi, Ieri, un giorno feriale, o una data (come in  `sf-list` ).  `none`  visualizza un singolo elenco.
- `label`   `string`. Nome accessibile per l’area di navigazione. Quando vuoto, usa ”Conversazioni” o ”Archivia” nella lingua della pagina.
- `loading`   `boolean`. Default:  `false`. Mostra uno scheletro di elenco mentre la prima pagina viene caricata.
- `status` — `string`. Vuoto per impostazione predefinita. Visualizza un messaggio, ad esempio un errore, al posto dell’elenco. Cancellarlo con una stringa vuota.
- `selected`   `string`. Vuota per impostazione predefinita. La conversazione aperta. Un clic lo richiede tramite open — id — e l’applicazione lo scrive indietro.
- `threads` — `array`  di  `object`. Default:  `[]`.
- `create-commands` — `array`  di  `object`. Default:  `[]`. Comandi di intestazione che sostituiscono Nuova conversazione: [ — id, testo, icona? — ], fornito come proprietà. Un comando selezionato emette crea — kind: id —. Un elenco vuoto mantiene il singolo comando Nuova conversazione. Sia la modalità di non creazione che quella di archiviazione nascondono questi comandi.
- `actions` — `array`. Default:  `[]`.

### Metodi

- `setThreads(args: object|list)` — Restituisce  `object`. Sostituisce l’elenco, mantenendo solo le conversazioni corrispondenti alla visualizzazione dell’archivio corrente.
- `appendThreads(args: object|list)` — Restituisce  `object`. Aggiunge la pagina successiva senza duplicare le conversazioni esistenti.
- `upsert(args: object)` — Restituisce  `object`. Inserisce o aggiorna una conversazione nell’ordine della data.
- `removeThread(args: object|string)` — Restituisce  `object`. Rimuove una conversazione dall’elenco.
- `moreFailed()` — Restituisce  `object`. Segnali che la pagina successiva non è riuscita a caricare. Raggiungendo la fine dell’elenco, la richiesta viene nuovamente eseguita.
- `rename(args: object|string)` — Restituisce  `object`. Inizia la ridenominazione in linea, come F2.
- `openMenu(args: object|string)` — Restituisce  `object`. Apre le azioni di conversazione, come il pulsante ” — ” della riga o Maiusc+F10.
- `setLoading(loading: boolean)` — Restituisce  `null`. Mostra uno scheletro e contrassegna l’elenco occupato mentre la prima pagina viene caricata.
- `setStatus(message: string)` — Restituisce  `null`. Visualizza un messaggio al posto dell’elenco, ad esempio un errore. Un valore vuoto lo cancella.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-chat-threads-create`   `detail`:  `{ kind?: string }`. L’utente ha selezionato Nuova conversazione o un comando di creazione ( `kind`  è il suo  `id` ).
- `sf-chat-threads-open`   `detail`:  `{ id: any }`. L’utente ha richiesto una conversazione. L’applicazione scrive indietro  `selected`.
- `sf-chat-threads-rename`   `detail`:  `{ id: any, title: string }`. L’utente ha rinominato una conversazione in linea. Il nuovo titolo viene visualizzato immediatamente. Se il salvataggio non riesce, ripristinare il titolo precedente tramite upsert.
- `sf-chat-threads-archive`   `detail`:  `{ ids?: array, id: any }`. Archivio  `{ids, id}`  (id rimane disponibile per gli ascoltatori della versione 1.0).
- `sf-chat-threads-restore`   `detail`:  `{ ids?: array, id: any }`. Ripristina  `{ids, id}`.
- `sf-chat-threads-apply`   `detail`:  `{ action: string, scope?: any, ids?: array, id: any }`. L’utente ha selezionato un’azione di riga definita dall’applicazione:  `{action, scope: entry, ids, id}`.
- `sf-chat-threads-load-more`   `detail`:  `{ direction: any }`. La fine della lista è stata resa visibile mentre  `has-more`  è stata impostata:  `{direction: after}`.
- `sf-chat-threads-toggle`   `detail`:  `{ archived: boolean }`. Navigare verso o dall’archivio.

### Accessibilità

- Ruolo: navigazione ( `navigation` ).
- Nome accessibile: fornito internamente.
- Chiavi:  `Tab`,  `ArrowUp`,  `ArrowDown`,  `Home`,  `End`,  `Enter`,  `Space`,  `F2`,  `Shift+F10`,  `ContextMenu`,  `Escape`.
- Focus: L’elenco ha una tabulazione tabindex. Si rivolge all’ultima riga visitata, altrimenti la riga aperta, altrimenti la prima. La riga aperta ha aria-current — page, media peso del carattere, e un evidenziamento del sistema in modalità colori forzati. F2 inizia il ridenoming in linea. Invio salvataggi, Escape annulla senza raggiungere il pannello circostante e lasciando il campo salva. Focus ritorna alla riga. Maiusco+F10 o la riga del menu si apre ”.

### Markup minimo

```html
<sf-chat-threads selected="t1"></sf-chat-threads>
```

### Origine

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-threads/rule.js#name=cl-chat-threads`
