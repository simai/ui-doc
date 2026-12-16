---
title: "Messaggio di chat"
description: "Il componente mostra un messaggio, i suoi allegati e le azioni disponibili per il lettore."
---

# Messaggio di chat

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

Il componente mostra un singolo messaggio: una risposta dell’assistente con formattazione, fonti, un indicatore di verifica e una valutazione oppure una domanda dell’utente con allegati. Il modello `person` mostra un messaggio durante una conversazione tra persone. Il componente comunica ciascuna azione dell’utente all’applicazione, che si occupa delle decisioni e dell’invio. Usalo in un flusso di chat personalizzato.

**Componente del set `chat`.** Il componente è distribuito con [SIMAI Chat](/it/sets/chat/) (`simai/ui-chat`, pacchetto npm `@simai-studio/chat`) e usa la licenza [Pro](/it/sets/licence/). L’esempio e il riferimento in questa pagina usano la release del set caricata dal sito. Il badge indica la versione del componente in quella release. Per le versioni di tutti i componenti vedi [Chat](/it/sets/chat/#release-del-set).

## Esempio

:::example {id="smart-components/chat-message/overview" label="Risposta con formattazione, fonti e valutazione"}
:::

## Markup

Utilizzare un singolo tag  `<sf-chat-message>`. L’host fornisce il messaggio,  `display`  e  `features`  tramite proprietà o un’isola di impostazioni JSON.

- `message`  contiene il messaggio. Senza di esso l’elemento è vuoto. Assegnandolo di nuovo, anche con lo stesso oggetto, il messaggio viene ripristinato.
- `display`  contiene lo stato lato host: attesa, occupato, feedback, riprova, sorgenti estratte e bozze. Nel modello  `person`  registra anche se il messaggio appartiene all’utente corrente, la sua posizione in un gruppo, stato di modifica ed eliminazione della conferma.
- `features`  definisce quali caratteristiche offre la superficie: feedback, modifiche proposte, memoria e chiarimento delle attività.
- L’elemento sancisce nuovamente il markup di risposta fornito dal server nel browser. Accetta paragrafi, elenchi, citazioni, codice, tabelle, tre dimensioni di intestazioni e collegamenti utilizzando percorsi  `http`,  `https`,  `mailto`  o relativi alle radici.

## Varianti

### Conversazione tra persone

Il modello  `person`  mostra l’autore, i gruppi di messaggi vicini, l’ora, l’etichetta modificata, gli allegati e i controlli di modifica ed eliminazione. I messaggi dell’utente corrente appaiono a destra.

:::example {id="smart-components/chat-message/person" label="Messaggio ricevuto e messaggio proprio"}
:::

## Stati

### Risposta in corso

Mentre si sta preparando una risposta, il messaggio mostra una fase come ”Cercando nella Knowledge Base” o ”Scrivere una risposta”. Aggiornare viene visualizzato se l’attesa si ferma, la risposta viene ritardata o la connessione viene persa.

:::example {id="smart-components/chat-message/waiting" label="Indicatore della fase in corso"}
:::

### Risposta non disponibile

L’host fornisce la formulazione per i rifiuti, le conversazioni chiuse, gli errori e i limiti di tariffa. Solo la risposta fallita più recente può mostrare Retry e solo fino a quando non viene riprovato. La finestra di chat lo contrassegna con  `sf-chat-message--last`. Per un messaggio autonomo, la pagina imposta questa classe. Se il server fornisce un tempo di ripristino in  `limit_resets_at`, appare su una seconda riga al di sotto del limite di tariffa.

:::example {id="smart-components/chat-message/failed" label="Errore e limite di richieste"}
:::

## Utilizzo

### Un singolo messaggio nella pagina

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: 'Ferie annuali — 28 giorni di calendario.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### Messaggio nel flusso

La finestra di chat inserisce il messaggio in un  [flusso dei messaggi](/it/smart/content/list-feed/)  attraverso il suo  `renderMessage`. Il feed funziona indipendentemente dalla chat. Per visualizzare un messaggio, ad esempio in un’anteprima, aggiungi direttamente l’elemento.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### Fonti e valutazione

Le note `[n]` nel testo diventano pulsanti quando hanno una fonte corrispondente e si trovano fuori da un blocco di codice. «Fonti · N» nella barra delle azioni apre l’elenco; una nota lo apre direttamente sulla propria fonte. Un estratto di oltre 160 caratteri viene ridotto a due righe. La valutazione «Utile» o «Non utile» permette di indicare il motivo e un commento in «Che cosa non va nella risposta?». Gli eventi corrispondenti sono `rate`, `cancel` e `drafted`.

### Nelle conversazioni tra persone

L’host abilita queste funzionalità con i campi dei messaggi e  `display`. Quando omesso, il messaggio mantiene il suo comportamento predefinito.

| Campo o impostazione | Descrizione |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]`, entrambi i modelli: chip di reazione sotto il messaggio. Selezionandone uno emette  `react {id, emoji, on}`. L’host aggiorna il conteggio. |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`, entrambi i modelli: una citazione sopra il messaggio. Selezionandolo emette  `open {id, kind: quote, target}`. |
| `message.speaker` | Modello  `{kind: assistant\|agent\|bot, name}`,  `default`: identifica l’altoparlante. |
| `message.asked_by` | `{name}`: ”su richiesta di...” seguito dal nome esattamente come fornito. L’host fornisce la forma grammaticale appropriata. |
| `display.document` | Un documento completo senza una bolla. Copia e feedback rimangono visibili. Usa  `display.showAuthor: false`  per nascondere il simbolo e il nome in una conversazione one-to-one. |
| `display.canReact`, `canReply` | Pulsanti Reaction e Reply. In  `person`, Modifica ed Elimina quindi spostati nel menu ” — ”. Con nessuna delle due funzionalità abilitate, i due pulsanti originali rimangono. |
| `display.reacting` | La reazione emoji è in sospeso. Il chip ignora ulteriori pressioni. |
| `display.picker` | Il selettore a sei emoji è aperto. Apertura e chiusura emettono  `toggle {kind: react, open, quiet?}`. |
| `display.replyLoaded: false`, `replyDeleted` | Se il messaggio originale manca nel feed, mostra un suggerimento senza scorrere. Se eliminato, mostra ”Messaggio eliminato”. |
| `display.canStop` | Interrompere la risposta in attesa di un documento. Emette  `stop {id}`. |
| `display.fold_open` | Il testo completo è stato ampliato.  `toggle {kind: fold, open}`. |

Il testo lungo del documento viene accorciato se contiene circa 14 righe (più altre due in riserva), contando dall’altezza del testo nella colonna; la tabella non viene nascosta e rimane visibile, la frase è posizionata al di fuori del testo. L’avatar di una persona – `sf-avatar` (`inert`, non un punto di interruzione nella barra; l’immagine non è stata caricata – le iniziali in un colore attenuato in base al nome); un simbolo che non rappresenta una persona – la formattazione `avatars` con `sf-icon`: le impostazioni dell’icona `sf-avatar` non sono presenti. La parola accanto al nome – `sf-badge`. La visualizzazione senza il runtime (widget, pilota) mostra le lettere e l’icona precedenti, e non ha `ctx.avatar`.

### Aspetto

Il componente legge queste variabili pubbliche senza impostarle:  `--sf-chat-message-width`  (larghezza della colonna di lettura),  `--sf-chat-message-text-color`,  `--sf-chat-message-muted-color`,  `--sf-chat-message-bubble-color`  e  `--sf-chat-message-border-color`.

## Accessibilità

- Un messaggio è un  `article`  denominato ”Assistant” o ”You”, o il nome per il suo autore nel modello  `person`. Una risposta in sospeso ha  `aria-busy="true"`.
- Copia, feedback, fonti e pulsanti di citazione hanno nomi accessibili. Una regione live educata annuncia i risultati di copia e feedback. Errori e connessioni perse usano  `role="alert"`.
- Nella domanda di feedback, Inserisci invii e Escape ignora. Nell’editor  `person`, Invio salva, Shift+Inserisce una interruzione di riga e Escape annulla. Cancella messa a fuoco di conferma Annulla.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `chat`  manifesto nella versione  `chat-1b76c55e12c8`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-message>` |
| Scopo | Un messaggio di chat: un assistente risponde con formattazione, fonti, stato di verifica, note, una modifica proposta, feedback e chiarimento delle attività o una risposta in sospeso. Può anche mostrare una domanda dell’utente con allegati o un messaggio tra persone nel modello  `person`. Il componente segnala l’azione dell’utente e l’applicazione determina il suo effetto. |
| Contratto | `smart.chat-message`, versione  `1.8.2` |
| Distribuzione | `chat`  pacchetto ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |

### Attributi

- `template`   `string`. Predefinito:  `default`.  `default`  visualizza una risposta di assistente o una domanda di utente (Messaggio in API.md).  `person`  visualizza un messaggio tra le persone.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `message`   `object`. Messaggio fornito tramite la proprietà o un’isola JSON. Il testo normale viene reso come testo e l’HTML viene sanificato. Le conversazioni tra persone (1.4.0) supportano le reazioni e la risposta_to. Un autore di documenti supporta asked_by.
- `display` — `object`. Default:  `{}`. Stato lato applicazione (visualizzazione 0.3): attendere, occupato, feedback, riprovato, nota, codice, sources_open, steps_open, brief, brief_draft. Per persona: proprio, primo, ultimo, showNome, modifica, askDelete, conflict (1.2.0), divisore (1.2.0), giorno, editLimit (1.3.0).
- `features`   `object`. Default:  `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. Caratteristiche offerte da questa superficie: feedback, modifiche proposte, note di memoria e chiarimento delle attività.

### Metodi

- `focus(options?: object)` — Restituisce  `null`. Concentra l’elemento base.
- `focusField(blockId: string, key?: string)` — Restituisce  `boolean`. Rivela e mette a fuoco un campo di carta ( `x-blocks`, 1.7.0). Identifica un valore di documento mancante per il blocco di carta  `id`  e la chiave di campo. Restituisce se questo messaggio contiene la carta.
- `settleBlock(blockId: string, result: object)` — Restituisce  `null`. Risposta dell’applicazione alla presentazione della carta ( `x-blocks`, 1.6.0): applicata  `{block}`, conflitto o rifiutata con errori di campo, il motivo chiuso (rimuove i pulsanti della carta) o un messaggio dell’applicazione. La finestra chiama questo metodo e la carta visualizza la risposta.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-chat-message-retry`   `detail`:  `{ id?: any, key?: string, kind?: string }`. Riprovare una risposta non riuscita  `{id}`, un messaggio utente non inviato  `{key}`  (la sua chiave client) o un allegato utente non riuscito  `{id, key, kind: file}`.
- `sf-chat-message-check`   `detail`:  `{ id: any }`. Aggiorna dopo aver aspettato le fermate, una risposta è ritardata o la connessione è persa. Chiede all’applicazione se la risposta è arrivata (verbo specifico per chat  `check` ).
- `sf-chat-message-rate`   `detail`:  `{ id: any, value: string, reason?: string|null, note?: string }`. Utile o non utile  `{id, value: up|down}`, o Invia sulla scheda di feedback  `{id, value: down, reason, note}`. I pulsanti riflettono immediatamente il feedback. L’applicazione lo memorizza in  `display.feedback`.
- `sf-chat-message-cancel`   `detail`:  `{ id: any, kind: string }`. Non ora o Escape sulla scheda di feedback  `{id, kind: rate}`. La valutazione Non utile rimane.
- `sf-chat-message-drafted`   `detail`:  `{ id: any, reason: string|null, note: string }`. L’utente ha cambiato la selezione o il commento  `{id, reason, note}`  sulla scheda di feedback. L’applicazione memorizza anche la bozza in  `display.feedback.draft`.
- `sf-chat-message-toggle` — `detail`: `{ id: any, kind: string, open: boolean, quiet?: boolean }`. Si è aperta o chiusa una parte locale: elenco delle fonti ({kind: sources}, memorizzato come display.sources_open), fasi della risposta ({kind: steps}, display.steps_open dalla 1.1.0) oppure, nel modello person, editor ({kind: edit}, display.editing) o conferma di eliminazione ({kind: delete}, display.askDelete). Nelle conversazioni fra persone dalla 1.4.0 l’evento comprende anche la scelta della reazione ({kind: react}) e la contrazione del testo lungo ({kind: fold}).
- `sf-chat-message-open`   `detail`:  `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. Un allegato sorgente o risposta richiede un’anteprima: — id, type: preview, source —. Un’applicazione che fornisce l’anteprima annulla l’evento. Altrimenti una citazione apre l’elenco sorgente e un file apre una nuova scheda. Facendo clic su un preventivo invia — id, type: quote, target —. Richiesta di una discussione di messaggio invia — id, type: thread —.
- `sf-chat-message-copied`   `detail`:  `{ id: any, done: boolean }`. La risposta è stata copiata con le sue fonti  `{id, done}`. La riga di azione annuncia educatamente il risultato.
- `sf-chat-message-submit` — `detail`: `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. La risposta alla domanda viene tramite un messaggio (API.md v1.2): una soluzione con le parole dell’utente, più risposte separate da ”; ” con ”—” per i campi mancanti o ”Sì” sulla scheda. Oppure, salvare o annullare la scheda (1.6.0, `x-blocks`): `{id, kind: block, block_id, action, revision, values}`, in `values` — solo i campi modificati, il valore di un campo numerico come stringa; l’interfaccia risponde tramite `settleBlock`.
- `sf-chat-message-save`   `detail`:  `{ id: any, values: object }`. Nel modello  `person`, il messaggio modificato  `{id, values: {body}}`  (porta  `message.edit` ). Il testo non modificato o vuoto produce invece  `toggle {kind: edit, open: false}`.
- `sf-chat-message-delete`   `detail`:  `{ ids: array }`. Nel modello  `person`, Elimina è stato confermato  `{ids: [id]}`  (porta  `message.delete` ).
- `sf-chat-message-react`   `detail`:  `{ id: any, emoji: string, on: boolean }`. Una selezione di chip o picker di reazione: — id, emoji, on —. L’applicazione mantiene il conteggio. display.reaction segna una reazione in sospeso.
- `sf-chat-message-reply`   `detail`:  `{ id: any }`. Risposta: — id —. L’applicazione determina a quale messaggio risponde il compositore.
- `sf-chat-message-stop`   `detail`:  `{ id: any }`. Fermare una risposta in sospeso se display.canStop lo permette: — id —.

### Accessibilità

- Ruolo: articolo ( `article` ).
- Nome accessibile: fornito internamente.
- Tasti:  `Tab`,  `Enter`,  `Escape`,  `Shift+Enter`.
- Focus: il messaggio è un `article` con nome «Assistente» o «Tu»; per il modello `person` il nome è quello dell’autore oppure «Tu». Una risposta in attesa espone `aria-busy`. Copia, valutazione, fonti e note sono pulsanti con un nome accessibile. La nota apre l’elenco e sposta il focus sulla fonte corrispondente. Una regione live discreta nella barra delle azioni annuncia l’esito della copia o della valutazione. Errori e interruzioni della connessione usano `role=alert`. Nel pannello dei commenti Invio invia ed Esc chiude. Nelle domande di chiarimento, Invio nel campo della risposta personalizzata invia la risposta. Nell’editor del modello `person` Invio salva, Maiusc+Invio va a capo ed Esc annulla. Nella conferma di eliminazione il focus iniziale va su «Annulla».

### Markup minimo

```html
<sf-chat-message></sf-chat-message> with element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: 'Ferie annuali — 28 giorni di calendario.'}
```

### Origine

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## Vedi anche

- [Flusso dei messaggi](/it/smart/content/list-feed/) — Il feed che contiene il messaggio.
- [Campo di composizione](/it/sets/chat/chat-composer/) — — Inserisci domande e allega file.
- [Conferma di una modifica](/it/smart/actions/confirm-change/) — — La scheda di proposta all’interno di una risposta.
