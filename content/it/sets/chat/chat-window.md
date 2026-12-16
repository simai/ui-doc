---
title: "Finestra di chat"
description: "La finestra riunisce elenco delle conversazioni, conversazione aperta, composizione, selezione dell’interlocutore e file personali."
---

# Finestra di chat

:badge[sf-chat-window]{variant=outline scheme=on-surface size=1/2} :badge[1.15.0]{variant=outline scheme=on-surface size=1/2}

La finestra della chat comprende l’elenco delle conversazioni, la conversazione aperta, il campo di composizione, il selettore dell’interlocutore e I miei file. Il Loader ne carica automaticamente le parti: [Elenco delle conversazioni](/it/sets/chat/chat-threads/), [Flusso](/it/smart/content/list-feed/), [Campo di composizione](/it/sets/chat/chat-composer/), [Selettore dell’interlocutore](/it/sets/chat/chat-interlocutor/) e [Messaggio della chat](/it/sets/chat/chat-message/). Usala quando ti serve una chat completa.

L’host fornisce i dati e risponde alle intenzioni della finestra. Gestisce le richieste di rete, le autorizzazioni, la fatturazione, la memoria e la consegna. La finestra mantiene solo lo stato locale della pagina: le bozze per ogni conversazione, che non è riuscita risposta è già stata provata, e dove focus dovrebbe muoversi.

**Componente del set `chat`.** Il componente è distribuito con [SIMAI Chat](/it/sets/chat/) (`simai/ui-chat`, pacchetto npm `@simai-studio/chat`) e usa la licenza [Pro](/it/sets/licence/). L’esempio e il riferimento in questa pagina usano la release del set caricata dal sito. Il badge indica la versione del componente in quella release. Per le versioni di tutti i componenti vedi [Chat](/it/sets/chat/#release-del-set).

## Esempio

:::example {id="smart-components/chat-window/overview" label="Conversazione, elenco e campo di composizione" preview=sandbox}
:::

## Markup

Nell’intestazione, c’è un tag che elenca le funzionalità: `<sf-chat-window capabilities="…">`. La pagina trasmette porte e dati (vedi [Porta e richieste](#porta-e-richieste)).

- `capabilities`  elenca le parti della porta supportate dall’host ( `assistant`,  `people`,  `files`,  `edit`,  `delete`,  `feedback`,  `proposals`,  `conversation-create`,  `conversation-manage`,  `interlocutors`,  `read` ) e le funzionalità specifiche della finestra, separate da spazi.
- Utilizzare  `landmark`  e  `heading-level`  per incorporare la finestra in un’altra pagina, con  `section`  e il livello di intestazione  `2`.
- Queste impostazioni del portale: `me`, `conversations`, `conversation`, `messages`, `history`, `feed-state`, `limits`, `interlocutors`, `notice`. Diverse contemporaneamente – azione `set-data {data}`.

## Varianti

### Finestra incorporata

`embedded`  incorpora la finestra in una pagina con il suo bordo e un’altezza determinata dal suo contenitore. Nell’esempio si trova sotto l’intestazione della pagina.  `landmark="section"`  la rende una sezione della pagina e  `heading-level="2"`  imposta la sua intestazione un livello sotto l’intestazione della pagina in modo che i lettori di schermo annunceranno correttamente la gerarchia.

Senza  `embedded`, la finestra occupa l’altezza della finestra completa per l’uso su una pagina dedicata. Questi esempi utilizzano finestre incorporate in modo che i fotogrammi di esempio possano adattarsi al loro contenuto.

:::example {id="smart-components/chat-window/embedded" label="Finestra all’interno della pagina" preview=sandbox}
:::

## Stati

### Nessuna conversazione aperta

Prima che si apra una conversazione, la finestra centra un messaggio di benvenuto e il compositore attende una prima domanda. Se l’host non dichiara partner ( `interlocutors` ), la finestra sostituisce il compositore con ”Seleziona una conversazione a sinistra o avviane una nuova”.

:::example {id="smart-components/chat-window/greeting" label="Saluto senza conversazione aperta" preview=sandbox}
:::

## Utilizzo

### Porta e richieste

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create"></sf-chat-window>
<script type="module">
  const chat = document.querySelector('sf-chat-window');
  chat.connectPort({
    port: 'simai.chat-port', version: '1.0.0', capabilities: ['conversation-manage'],
    raise: (intent, payload) => host.answer(intent, payload), // {answer, reason, data}
  });
  chat.setData({me, conversations, conversation: null, messages: [], history: {has_older: false}, feed_state: 'ready'});
</script>
```

Fornire la porta con l’azione di base  `connect-port {port}`. La porta è un oggetto  `{port, version, capabilities, raise}`. La sua funzione  `raise`  risponde a un intento con  `{answer, reason, text, data}`. Il campo  `answer`  è  `applied`,  `conflict`,  `refused`  o  `unavailable`. La finestra applica i dati restituiti in una risposta riuscita come farebbe con qualsiasi dato in arrivo.

Ogni intento nasce da un evento di finestra `sf-chat-window-<verbo>` con `detail` `{request-id, intent, kind, payload}`. L’evento è annullabile: la pagina che lo genera rifiuta l’intento e il port non viene richiesto. Un host senza port ascolta questi eventi e risponde con l’azione `settle {request-id, result}`.

```js
chat.addEventListener('sf-chat-window-open', (event) => {
  if (event.detail.kind === 'conversation') history.pushState({}, '', `/chat/${event.detail.payload.conversation_id}`);
});
```

### Funzionalità proprie della finestra

Oltre alla finestra principale, esiste una funzione specifica, e l’host la dichiara in `capabilities`: `x-archive-view` – archiviazione come elenco separato, `x-conversations-paging` – la pagina successiva dell’elenco, `x-conversations-search` – ricerca per titolo, `x-conversation-pin` – ”Fissa”, `x-early-upload` – caricamento automatico del file al momento della selezione, `x-my-files` – ”I miei file” al posto della conversazione, `x-brief` – chiarimento della richiesta nella risposta, `x-conversation-start` – ”Nuova conversazione” e ”Nuovo gruppo”, `x-members` – ”Partecipanti” del gruppo aperto, `x-members-manage` – gestione della composizione, `x-reactions` – reazioni al messaggio, `x-reply` – risposta al messaggio.

### Layout ed elementi della pagina

SIMAI Framework dispone le aree della finestra usando lo spazio di lavoro `.sf-workspace` del core. Il layout dipende dalla larghezza del contenitore. Oltre 72rem, elenco, conversazione e anteprima delle fonti occupano tre colonne. Sotto quella larghezza si vede un’area per volta: il comando «Conversazioni» nell’intestazione riporta all’elenco, mentre l’anteprima della fonte si apre sopra la conversazione con lo sfondo oscurato. La finestra fornisce ricerca, intestazione, campo di composizione al piede della colonna di lettura e sezione «I miei file» al posto della conversazione. La pagina aggiunge i propri elementi — collegamento per saltare la navigazione, pulsanti, indicatore di consumo e finestra di sessione scaduta — in `parts` prima di collegare la finestra. La barra personalizzata va inserita per prima in `parts.shell` con la classe `.sf-workspace-rail`. Per nascondere l’elenco, imposta `data-sf-workspace-list="hidden"` sull’elemento contenitore. Le classi `chat-shell--side-hidden`, `chat-shell--side-open`, `chat-shell--preview` e `chat-shell--preview-sheet` sono state rimosse. Le variabili disponibili sono `--sf-chat-window-side-width`, `--sf-chat-window-side-color`, `--sf-chat-window-width`, `--sf-chat-window-text-color`, `--sf-chat-window-muted-color` e `--sf-chat-window-border-color`.

### Tra persone

Abilitare  `people`  per le conversazioni tra persone. Queste funzionalità sono abilitate con  `people`. Le reazioni e le risposte richiedono anche le proprie capacità.

**Chi parla.** La presentazione segue l’autore del messaggio. `author.kind` ammette `person` (predefinito), `assistant`, `agent` e `bot`. Il campo è successivo alla porta 1.0 e viene letto soltanto con `people`. In assenza di questa funzionalità, `kind: assistant` equivale a `assistant`. Per una persona si usano un fumetto e `sf-avatar` (da `author.avatar_url` o `author.avatar`, altrimenti le iniziali). Gli altri autori appaiono come documenti a tutta colonna, senza fumetto, con testo allineato a quello dei messaggi personali. Un simbolo neutro, il nome e la parola «IA», «Agente» o «Bot» permettono di distinguerli anche senza colore. La dicitura «su richiesta di…» usa `asked_by: {name}`: l’applicazione fornisce il nome già nella forma da visualizzare. Il documento contiene fasi, fonti, file e attesa. I comandi per copiare e valutare sono sempre visibili; la valutazione effettuata è visibile solo a chi l’ha data. Oltre circa 14 righe il testo si contrae dietro «Mostra tutto». Tabelle e proposte restano estese. La ricerca nella conversazione trova il testo nascosto solo dopo l’espansione. In una conversazione diretta (`conversation.type: private`) nome e simbolo compaiono nell’intestazione e non si ripetono nel flusso. Il documento non è modificabile; si può eliminare con `can_delete`.

** Disponibilità del compositore.** Una risposta AI in corso lascia il compositore disponibile. Non si mette in coda a nessuno o si concentra quando è completato. Solo il messaggio stesso mostra un pulsante di arresto e solo quando l’host lo consente ( `can_stop` ) e  `assistant`  è presente. La finestra emette  `wait.stop {conversation_id}`, poiché la porta non ha verbo per fermare un singolo messaggio. Mentre viene inviato il messaggio dell’utente, il compositore attende senza un pulsante di arresto.

**Header.** Con  `people`, l’intestazione identifica il partner con l’avatar della riga di elenco ( `avatar` ), un titolo e un sottotitolo ( `subtitle`  dalla riga o conversazione, ad esempio ”12 membri” o ”Online”). Il selettore assistente vuoto rimane nascosto senza  `interlocutors`. Senza  `people`, l’intestazione standard rimane.

#### Reazioni

`message.reactions: [{emoji, count, mine}]`  aggiunge chip di reazione sotto il messaggio con uno stato premuto e un nome accessibile come ”Reazione  —, 3, il tuo”. Hover o messa a fuoco rivela fino a tre controlli: Rispondi (con  `x-reply` ), Reazione, e un menu ” — ” con Modifica ed Elimina quando consentito. Sui touchscreen rimangono visibili e hanno obiettivi touch di almeno 44 px. Senza  `x-reactions`  e  `x-reply`, un messaggio umano mantiene i suoi due pulsanti Escape-emo.

`message.react {conversation_id, message_id, emoji, on}`  emette  `react`. Fino a quando l’host non risponde, il chip è in attesa ( `aria-busy` ), ignora ulteriori pressioni e mantiene il suo vecchio conteggio. Su  `applied`  con  `data: {message}`, la finestra fonde il messaggio per revisione. Una revisione uguale è accettata perché una reazione non deve essere modificata. Una revisione precedente viene ignorata. Un rifiuto visualizza una linea di stato silenziosa sopra il compositore senza modifiche ai conteggi. Le reazioni non sono disponibili per i messaggi non disponibili per i messaggi propri.

#### Rispondere a un messaggio

`message.reply_to: {id, author: {name}, text}` appare come citazione sopra il fumetto o il documento, con nome, una riga di testo e una linea a sinistra. «Rispondi» mostra sopra il campo una barra con la citazione e il pulsante di chiusura e sposta il focus nel campo. Esc rimuove prima la barra. Un clic sulla citazione scorre fino al messaggio originale presente nel flusso e lo evidenzia brevemente (con `prefers-reduced-motion` lo scorrimento è immediato e senza animazioni). Se il messaggio non è stato caricato, la posizione resta invariata e appare «Messaggio non caricato». Per un originale eliminato appare «Messaggio eliminato» (`reply_to.is_deleted` oppure originale già rimosso dal flusso).

Invio. Port 1.0 impedisce campi aggiuntivi in `message.send` (`additionalProperties: false`), quindi la risposta viene inviata con la sua intenzione `message.reply`, lo stesso evento `submit` con `kind: reply` e gli stessi campi più `reply_to_id`: `{conversation_id, body, files, client_key, interlocutor, reply_to_id}`. Senza citazione – normale `message.send`. Host richiede un singolo caso nell’adattatore; ripetizione – `message.retry` per lo stesso `client_key`.

La barra delle citazioni viene cancellata dopo un invio riuscito. Se l’invio non riesce, rimane con il testo della bozza. Cambiare le conversazioni lo nasconde. Come il testo della bozza, viene ricordato per conversazione in questa pagina e ripristinato quando l’utente ritorna.

### Nuova conversazione e nuovo gruppo

Con  `x-conversation-start`, l’intestazione di elenco offre Nuovo messaggio diretto e Nuovo gruppo. Il modulo appare al posto della conversazione e riempie lo schermo sui telefoni. Il componente  `sf-input-lookup`  cerca le persone. La finestra chiede all’host tramite  `recipients.search {query}`  (evento  `query`,  `kind: recipients` ), e la risposta è  `data: {items: [{id, name}]}`. Gli utenti non possono selezionare se stessi.

Selezionando una persona inizia immediatamente una conversazione diretta con  `conversation.start {kind: 'private', user_id}`. Per un gruppo, Crea invia  `conversation.start {kind: 'group', title, member_ids, client_key}`. Entrambi emettono  `create`. L’host risponde  `applied`  con  `data: {conversation}`  e fornisce l’elenco aggiornato  `conversations`. La finestra chiude il modulo, apre la conversazione e concentra il compositore.  `limits.group`  imposta i limiti di gruppo. I valori predefiniti sono 120 caratteri per il titolo, 49 persone, almeno 2 caratteri per una finestra di ricerca standard rimane invariata.

### Partecipanti al gruppo

Con `x-members`, in un gruppo aperto (`conversation.type` – `group` o `channel`), nell’header c’è il comando ”Partecipanti”. Questo si posiziona al posto della conversazione, con un titolo e ”Torna indietro”; ”Escape” lo chiude e riporta il focus sulla squadra. La finestra ”Composizione” chiede all’apertura: `members.list {conversation_id}`, evento `open`, `kind: members`; risposta – `data: {participants: [{id, name, role}]}`, fino a 500 persone. Ruoli: ”Proprietario”, ”Responsabile”, ”Partecipante”, ”Osservatore”. Senza `x-members-manage`, la vista è solo per la lettura.

Con `x-members-manage` la vista permette di gestire il gruppo. L’intestazione offre «Aggiungi» se la conversazione dichiara `can_manage` e «Esci» con `can_leave`. Nel menu ⋯ di ogni riga compaiono «Ruolo», «Rimuovi» e «Trasferisci proprietà» secondo le autorizzazioni `canChangeRole`, `canRemove` e `canTransfer` fornite dall’applicazione. In assenza di un’autorizzazione il relativo pulsante viene omesso. Rimozione, trasferimento e uscita richiedono una conferma sul posto; il cambio di ruolo ha effetto immediato. «Aggiungi» apre lo stesso selettore di persone usato per creare il gruppo e avverte che il nuovo partecipante potrà leggere l’intera conversazione.

Le richieste sono `member.add`, `member.remove`, `member.role`, `member.transfer` e `member.leave`, tutte tramite l’evento `apply` con `kind: member`. Per aggiunta, cambio di ruolo e trasferimento l’applicazione restituisce l’elenco aggiornato `{participants}`; per la rimozione restituisce `{removed_user_id}`. Dopo l’uscita la finestra chiude la vista e apre di nuovo la conversazione. `can_manage` e `can_leave` nella risposta con l’elenco dei membri hanno la precedenza sui flag della conversazione, perché il trasferimento di proprietà cambia il ruolo di chi sta leggendo.

## Accessibilità

- Ogni parte mantiene il proprio comportamento della tastiera, inclusa la navigazione con i tasti freccia nell’elenco e l’inserimento nel compositore.
- Il compositore riceve la messa a fuoco dopo una nuova conversazione, un cambio di partner o l’ultima risposta in sospeso. Se l’elemento focalizzato scompare, la messa a fuoco si sposta su Ripristina sopra il compositore invece di tornare alla pagina.
- L’apertura dei miei file ne focalizza l’intestazione. Torna e Escape torna al compositore. Elimina chiede conferma nella riga e si concentra Annulla. Dopo l’eliminazione, lo stato attivo si sposta nella riga che ha preso il suo posto.
- La linea di stato sopra il compositore è una regione dal vivo educata. Rimane visibile mentre è in bilico o concentrato. Un errore usa  `role="alert"`  e offre Retry.
- Quando la regione focalizzata è nascosta, il Framework si sposta in modo da concentrarsi sulla riga attiva ( `aria-current` ) al ritorno nell’elenco o su Back to conversations all’ingresso della conversazione.

## Riferimento API

Questo riferimento proviene dal componente del pacchetto  `chat`  manifesto nella versione  `chat-1b76c55e12c8`, costruito contro la versione di Framework  `ui-22467e65a6a9`. Si aggiorna con ogni versione. Per correggere una descrizione, modificare il manifesto.

A ogni attributo corrisponde una proprietà dell’elemento in camelCase: per esempio, a `search-placeholder` corrisponde `searchPlaceholder`. La proprietà di `template` si chiama `templateName`.

| | |
|:---|:---|
| Tag | `<sf-chat-window>` |
| Scopo | La finestra di chat usa la porta `simai.chat-port` 1.0.0 dell’applicazione. Comprende le conversazioni con archivio, paginazione, ricerca e fissaggio, la conversazione aperta con messaggi, proposte, valutazioni e descrizioni delle attività, il campo per testo e file con domande in coda durante l’attesa, la ricerca nella conversazione, l’interlocutore e «I miei file». L’applicazione gestisce il server, fornisce i dati e risponde a ogni richiesta tramite la porta o l’azione `settle`. |
| Contratto | `smart.chat-window`, versione  `1.15.0` |
| Distribuzione | `chat`  pacchetto ( `SF_BOOT_CONFIG.packages.chat` ) |
| [Ciclo di vita](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | Sperimentale. L’API può cambiare tra le versioni. |
| [Stato di preparazione](/it/guide/smart-components/quality/#idoneità-del-componente-al-rilascio) | `host-required` |

### Attributi

- `template`   `string`. Default:  `default`. Nome del modello di rendering.  `default`  è integrato.
- `root-class` — `string`. Svuotare per impostazione predefinita. Classi CSS personalizzate per l’elemento reso.
- `root-style` — `string`. Vuoto per impostazione predefinita. Stili personalizzati per l’elemento reso, ad esempio  `max-width: 20rem`.
- `capabilities` — `string`, di default è vuoto. L’applicazione offre diverse funzionalità del port, accessibili tramite spazi (`assistant`, `people`, `files`, `edit`, `delete`, `feedback`, `proposals`, `conversation-create`, `conversation-manage`, `interlocutors`, `read`), e estensioni della finestra (`x-archive-view`, `x-conversations-paging`, `x-conversations-search`, `x-conversation-pin`, `x-early-upload`, `x-my-files`, `x-brief`, `x-conversation-start`, `x-members`, `x-members-manage`, `x-reactions`, `x-reply`, `x-threads`, `x-blocks`). Ciò che non è specificato, non è offerto: in caso di richiesta, la risposta è ”non disponibile” senza un evento specifico. La proprietà accetta anche un array.
- `landmark`   `string`. Default:  `main`. Valori:  `main`,  `section`. Usa  `main`  quando la finestra occupa l’intera pagina. Usa  `section`  all’interno di una pagina che ha il suo  `main`.
- `heading-level`   `integer`. Default:  `1`. Range: 1 — 2. Livello di intestazione per la conversazione della finestra e le intestazioni di benvenuto. Usa  `2`  all’interno di un’altra pagina.
- `embedded`   `boolean`. Default:  `false`. Incorpora la finestra nella pagina dell’applicazione, utilizzando l’altezza del suo contenitore e disegnando il proprio bordo.
- `no-queue`   `boolean`. Default:  `false`. Disabilita la coda. In attesa di una risposta, il compositore blocca l’invio e spiega perché.
- `feed-state`   `string`. Default:  `ready`. Valori:  `ready`,  `loading`,  `revoked`. Dati della porta  `feed_state`:  `loading`  ridisegna la colonna e  `revoked`  cancella gli elementi feed, draft e unsent. Impostare tramite la proprietà ( `feedState`  o  `feed_state`  sulla porta).
- `me`   `object`. Dati di porta  `me {id, name}`: identifica il lettore.
- `conversations`   `array`. Default:  `[]`. Dati di porta  `conversations`   `[{id, title, type, interlocutor, unread_count, updated_at, archived, pinned}]`, il più recente.  `pinned`  viene da  `x-conversation-pin`.
- `conversation`   `object`. Port data  `conversation`: la conversazione aperta  `{id, title, interlocutor, can_send, archived, revoked}`, o  `null`  quando non è aperta.
- `messages` — `array`, di default `[]`. I dati delle porte `messages` — sono messaggi di conversazione aperta, con quelli più vecchi in alto (`kind person|assistant`, `body`, `html`, `files`, `status`, `stage`, `wait`, `sources`, `verification`, `notices`, `proposal`, `feedback`, `summary`, `limit_resets_at`, `brief`, `local`).
- `history` — `object`. Default:  `{"has_older":false}`. Dati di porta  `history {has_older}`.
- `limits` — `object`. Default:  `{}`. Limiti di dati di porta — body_chars, file_per_message, file_bytes, file_types —. Con x-conversation-start la finestra ha anche limiti di gruppo — title_chars, members_max, search_min, search_max, query_chars? —, defaulting over 120, 49, 2, 20, limits, unchars e.
- `interlocutors`   `array`. Default:  `[]`. Dati di porta  `interlocutors`   `[{id, title, greeting, suggestions, capabilities {attachments, proposals, memory}}]`. La prima voce è quella predefinita.
- `notice`   `object`. Dati di porta  `notice {kind: info|error, text, retry}`: una riga sopra il compositore. Gli errori offrono Riprova quando  `retry`  è una funzione.
- `conversation-list`   `object`. Default:  `{"archived":false,"has_more":false,"loading":false}`. Dati finestra ( `x-archive-view`,  `x-conversations-paging`,  `x-conversations-search` )  `{archived, has_more, loading, query}`: l’elenco visibile, la disponibilità di un’altra pagina, lo stato di caricamento e la query di ricerca.
- `composer-files`   `array`. Default:  `[]`. Dati finestra ( `x-early-upload` ): chip di compositore nel formato di file della porta  `{key, id, name, size, state: uploading|ready|failed, progress, reason}`.
- `my-files`   `object`. Dati della finestra ( `x-my-files` )  `{files [{id, name, size, type, created_at, saved_to_base, download_url}], used_bytes, quota_bytes}`. L’applicazione fornisce l’URL  `download_url`.

### Proprietà nel documento di layout

Un nodo  `smart.chat-window`  in un  [documento di layout](/it/guide/layouts/building/smart-component/)  ( `simai.composition.document.v1` ) accetta quanto segue:

- Proprietà:  `template`,  `capabilities`,  `landmark`,  `heading-level`,  `embedded`,  `no-queue`,  `feed-state`.

Utilizzare gli stessi valori e tipi degli attributi corrispondenti. Fornire stringhe come stringhe, ad esempio  `"size": "1"`. Un numero come  `1`  viene rifiutato con  `schema_enum`  o  `schema_type`. Usare  `true`  o  `false`  per i booleani.

### Metodi

- `setData(args: object)` — Restituisce  `object`. Assegna più elementi dati di porta per nome di porta o nome di impostazione, saltando le chiavi sconosciute. Conserva il metodo 0.3  `applyData(partial)`. Azione  `set-data`  restituisce un risultato.
- `settle(args: object)` — Restituisce  `object`. Consente a un’applicazione senza porta di rispondere a un intento:  `result {answer, reason, text, data, current}`. Restituisce  `unknown-request`  se nessuna richiesta in sospeso corrisponde all’ID. Conserva il metodo 0.3  `answer(request_id, result)`. Azione  `settle`  restituisce un risultato.
- `startConversation()` — Restituisce  `object`. Inizia una nuova conversazione da un pulsante di pagina personalizzato (porta  `conversation.create` ) e si risolve quando l’applicazione risponde. Azione  `start-conversation`  restituisce un risultato.
- `openConversation(args: object|string)` — Restituisce  `object`. Apre una conversazione (porta  `conversation.open` ). Azione  `open-conversation`  restituisce un risultato.
- `focusComposer()` — Restituisce  `object`. Concentra il compositore, ad esempio dal collegamento di salto della pagina, o restituisce dai miei file. Azione  `focus-composer`  restituisce un risultato.
- `openFiles()` — Restituisce  `object`. Mostra i miei file al posto della conversazione ( `x-my-files` ). Restituisce  `capability-not-provided`  senza tale capacità. Azione  `open-files`  restituisce un risultato.
- `closeFiles(args?: object)` — Restituisce  `object`. Ritorna alla conversazione. Impostando  `focus`  su false foglie concentrarsi sul posto. Azione  `close-files`  restituisce un risultato.
- `setListFooter(args: object)` — Restituisce  `object`. Imposta il contenuto della pagina sotto l’elenco delle conversazioni, dopo I miei file (usare in Mirai24). Passa  `null`  per rimuoverlo. Azione  `set-list-footer`  restituisce un risultato.
- `openFind(args?: object)` — Restituisce  `object`. Apre la ricerca di conversazione e ne concentra il campo. Una query avvia immediatamente la ricerca. L’azione open-find restituisce un risultato.
- `closeFind(args?: object)` — Restituisce  `object`. Chiude la ricerca di conversazione e ripristina la messa a fuoco sul suo trigger. L’azione di ricerca ravvicinata restituisce un risultato.
- `openPreview(args: object)` — Restituisce  `object`. Apre un’anteprima sorgente accanto alla conversazione. Azione  `open-preview`  restituisce il risultato.
- `closePreview(args?: object)` — Restituisce  `object`. Chiude l’anteprima del sorgente e ripristina la messa a fuoco sul suo trigger. Azione  `close-preview`  restituisce il risultato.
- `openStart(args?: object|string)` — Restituisce  `object`. Mostra la nuova conversazione o il nuovo modulo di gruppo al posto della conversazione ( `x-conversation-start` ). Il tipo è  `private`  (default) o  `group`. Restituisce  `capability-not-provided`  senza tale capacità. Azione  `open-start`  restituisce un risultato.
- `closeStart(args?: object)` — Restituisce  `object`. Chiude la maschera. Impostando  `focus`  su false foglie mettere a fuoco in posizione. Altrimenti il focus ritorna al comando che l’ha aperto. Azione  `close-start`  restituisce un risultato.
- `openMembers()` — Restituisce  `object`. Mostra i membri del gruppo al posto della conversazione ( `x-members` ). Restituisce  `capability-not-provided`  senza tale capacità, o  `no-members`  se la conversazione aperta non è un gruppo. Azione  `open-members`  restituisce un risultato.
- `closeMembers(args?: object)` — Restituisce  `object`. Chiude la vista dei membri. Impostando  `focus`  su false foglie mettere a fuoco in posizione. Altrimenti mettere a fuoco restituisce al comando che l’ha aperto. Azione  `close-members`  restituisce un risultato.
- `focus(options?: object)` — Restituisce  `null`. Concentra l’elemento base.
- `applyData(partial: object)` — Restituisce  `object`. Imposta più elementi dati di porta e dati specifici della finestra, saltando le chiavi sconosciute. Ogni elemento è disponibile anche tramite una proprietà con lo stesso nome. Conservato da 0.3. L’azione  `set-data`  lo espone nel manifesto.
- `answer(request_id: string, result: object)` — Restituisce  `boolean`. Fornisce una risposta dell’applicazione a un intento:  `{answer, reason, text, data, current}`. La finestra applica i dati delle risposte riuscite come dati in entrata. Restituisce  `false`  per un  `request_id`  sconosciuto. Conservato da 0.3 per gli host senza porta. L’azione  `settle`  lo espone nel manifesto.
- `request(intent: string, payload?: object)` — — Restituisce  `object`. Aumenta un intento per nome della porta. Emette  `sf-chat-window-<verbo>`, quindi chiama il port  `raise`  o attende il  `settle`  dell’applicazione. Risolve con la risposta. Una capacità non dichiarata restituisce  `unavailable`  senza un evento. Un evento annullato restituisce  `refused`  con ragione  `prevented`.
- `connectPort(port: object)` — Restituisce  `object`. Azione di base  `connect-port {port}`, equivalente a  `setHostPort`. Fornisce l’adattatore  `{port: 'simai.chat-port', version, capabilities, raise(intent, payload)}`  che risponde a ogni intento.

### Eventi

Tutti gli eventi vengono attivati sull’elemento e sulla bolla. Vedere  [Nomi e vocabolario comune](/it/guide/smart-components/names/)  per i verbi utilizzati nei nomi degli eventi. Gli eventi degli elementi di base condivisi sono elencati in  [Modello del componente → Interfaccia di base](/it/guide/smart-components/model/#interfaccia-di-base).

- `sf-chat-window-open` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. La conversazione è stata aperta da una lista (tipo `conversation.open {conversation_id}`, tipo `conversation`), viene visualizzato l’archivio o la lista corrente (`x-archive-view`, `conversations.view {archived}`, tipo `list`), sono stati richiesti ”I miei file” (`x-my-files`, `files.list`, tipo `files`) oppure, accanto alla conversazione, si aprirà immediatamente una anteprima del codice (1.2.0: tipo `preview`, intento `preview.open`, payload `{source}`; questa azione è specifica della finestra, l’applicazione non riceve alcun dato; annulla l’evento per evitare l’apertura dell’anteprima – in tal caso, la nota aprirà la lista delle fonti). Oppure sono stati richiesti i partecipanti al gruppo (1.4.0, `x-members`, `members.list {conversation_id}`, tipo `members`). Oppure è stato richiesto un thread di discussione (`x-threads`, `thread.open`, tipo `thread`). Oppure, nella stessa area, si aprirà automaticamente un documento (1.12.0, `x-blocks`): tipo `document`, intento `document.open`, payload `{document}`.
- `sf-chat-window-load-more`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Richiede messaggi precedenti (porta  `history.older {conversation_id, before_id}`, tipo  `history` ) o la pagina successiva delle conversazioni ( `x-conversations-paging`,  `conversations.more {archived}`, tipo  `conversations` ).
- `sf-chat-window-submit`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Invia un messaggio (porta messaggio. invia — conversation_id, body, file, client_key, interlocutore — ) dal compositore, un suggerimento, una breve risposta o una domanda ripetuta. Una risposta a un messaggio (x-reply) utilizza message.reply, tipo risposta, con gli stessi dati più risposta_to_id. Salvataggio o cancellazione di un blocco xsubmit (1.0)
- `sf-chat-window-retry`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Ritira lo stesso messaggio usando il suo  `client_key`  (porta  `message.retry`, tipo  `message` ), o ritira un allegato non riuscito (porta  `file.retry {conversation_id, message_id, file_key}`, tipo  `file` ).
- `sf-chat-window-save` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Il messaggio è stato modificato tenendo conto della revisione (port message.edit); 1.3.0: dal modificatore del messaggio dell’utente, dopo un conflitto – nuovamente con la revisione corrente («Sostituire con la propria»).
- `sf-chat-window-delete`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Elimina un messaggio contro la sua revisione (porta message.delete, messaggio gentile; dalla 1.3.0, dopo la conferma in linea). Utilizzato anche per eliminare un file salvato (x-my-files files.remove — file_id —, tipo file).
- `sf-chat-window-read`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Segnala l’ultimo messaggio effettivamente letto (porta messaggio.leggi). Dal momento che 1.3.0 questo si accende quando la fine della conversazione è visibile, al massimo una volta ogni 2 secondi e solo per un messaggio successivo.
- `sf-chat-window-rate`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Ratei una risposta (porta  `message.rate {message_id, value, reason, note}` ).
- `sf-chat-window-answer`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Risponde a una modifica proposta. L’applicazione invia esattamente il comando proposto (porta  `proposal.decide {message_id, code, decision: confirm|cancel}` ).
- `sf-chat-window-check`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Controlla se è arrivata una risposta interrotta o ritardata (porta  `wait.check {message_id}` ).
- `sf-chat-window-stop`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Ferma in attesa di una risposta (porta  `wait.stop {conversation_id}` ).
- `sf-chat-window-create`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Inizia una nuova conversazione (porta  `conversation.create {interlocutor}` ), o una conversazione diretta o di gruppo (1.4.0,  `x-conversation-start`,  `conversation.start`, tipo  `private`   `{kind, user_id}`  o  `group`   `{kind, title, member_ids, client_key}` ).
- `sf-chat-window-rename`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Rinomina una conversazione (porta  `conversation.rename {conversation_id, title}` ).
- `sf-chat-window-archive`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Archivia una conversazione (porta  `conversation.archive {conversation_id, archived: true}` ).
- `sf-chat-window-restore`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Ripristina una conversazione dall’archivio (porta  `conversation.archive {conversation_id, archived: false}` ).
- `sf-chat-window-select`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Seleziona un partner di chat diverso e inizia una nuova conversazione (porta  `interlocutor.choose {interlocutor}` ).
- `sf-chat-window-query`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Cerca l’elenco per titolo ( `x-conversations-search`,  `conversations.search {query}` ) dopo una pausa di digitazione o su Invio, o cancella la ricerca su Escape. Cerca anche persone per una nuova conversazione (1.4.0,  `x-conversation-start`,  `recipients.search {query}`, tipo  `recipients` ).
- `sf-chat-window-pin`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Perni o unpins una conversazione dalle sue azioni di riga ( `x-conversation-pin`,  `conversation.pin {conversation_id, pinned}` ). Il verbo specifico della chat è  `events.pin.label`.
- `sf-chat-window-attach`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. File selezionati, eliminati o incollati per l’upload immediato ( `x-early-upload`,  `file.attach {files, conversation_id, interlocutor}` ).
- `sf-chat-window-detach`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Un chip è stato rimosso dal compositore ( `x-early-upload`,  `file.detach {key}` ).
- `sf-chat-window-settled`   `detail`:  `{ requestId: string, intent: string, payload: object, answer: "applied" | "conflict" | "refused" | "unavailable", reason?: string|null }`. Segnala la risposta dell’applicazione dalla porta o da  `settle`:  `{request-id, intent, payload, answer, reason}`. Si accende dopo l’applicazione dei dati di risposta e prima che la finestra reagisca localmente, ad esempio spostando la messa a fuoco.
- `sf-chat-window-toggle`   `detail`:  `{ kind: "find" | "preview" | "start" | "members", open: boolean, form?: "private" | "group" }`. Ricerca di conversazioni, anteprima della sorgente, il nuovo modulo di conversazione o i membri del gruppo aperti o chiusi:  `{kind: find|preview|start|members, open, form?}`. Gli stati dell’applicazione  `data-find-open`,  `data-preview-open`,  `data-start-open`  e  `data-members-open`  riportano le stesse informazioni.
- `sf-chat-window-react`   `detail`:  `{ requestId: string, intent: string, kind?: string, payload: object }`. Una reazione (x-reazioni): message.react — conversation_id, message_id, emoji, on —. Una risposta applicata con dati — message — si fonde per revisione.
- `sf-chat-window-apply` — `detail`: `{ requestId: string, intent: string, kind?: string, payload: object }`. Gestione dei partecipanti al gruppo (`x-members-manage`): `member.add`, `member.remove`, `member.role`, `member.transfer`, `member.leave`, tipo `member`; i pulsanti seguono i flag dell’applicazione (`canRemove`, `canChangeRole`, `canTransfer`; `can_manage`, `can_leave`).

### Accessibilità

- Ruolo: regione ( `region` ).
- Nome accessibile: fornito internamente.
- Chiavi:  `Tab`,  `Enter`,  `Shift+Enter`,  `Escape`,  `ArrowUp`,  `ArrowDown`,  `Home`,  `End`,  `F2`,  `Shift+F10`,  `Mod+F`.
- Focus: Ogni parte mantiene il suo comportamento da tastiera (roving focus nella lista, Enter in the compositor). Dopo aver avviato una nuova conversazione o aver cambiato partner, focus si sposta sul compositore. Quando l’ultima risposta in sospeso della conversazione viene completata, focus ritorna lì senza scorrere. Se l’elemento focus scompare, ad esempio perché la riga è stata archiviata, focus si sposta sul controllo di ritorno sopra il compositore. Una riga di stato temporaneo scompare solo quando non si sposta né si concentra e restituisce focus al compositore.

### Markup minimo

```html
<sf-chat-window capabilities="assistant feedback proposals conversation-create conversation-manage"></sf-chat-window> with element.connectPort({port: 'simai.chat-port', version: '1.0.0', capabilities: [], raise: (intent, payload) => host.answer(intent, payload)}) and element.setData({me, conversations, conversation: null, messages: []})
```

### Origine

- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window`
- `simai/ui-chat@1b76c55e12c8a2d6804f580896e53319c7b86b0b:package/src/smart/chat-window/rule.js#name=cl-chat-window`

## Vedi anche

- [Elenco delle conversazioni](/it/sets/chat/chat-threads/) — — Il lato sinistro della finestra.
- [Flusso dei messaggi](/it/smart/content/list-feed/) — — Il feed di conversazione.
- [Campo di composizione](/it/sets/chat/chat-composer/) — — Inserisci domande e allega file.
