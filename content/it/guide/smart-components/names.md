---
title: "Nomi e vocabolario comune"
description: "Come assegnare nomi a componenti smart, famiglie ed eventi. Ruoli, chiavi, verbi e termini del vocabolario simai.smart-vocabulary e scadenze degli alias."
---

# Nomi e vocabolario comune

I nomi dei componenti e degli eventi seguono regole comuni. Verbi, chiavi e termini per i dati provengono dal vocabolario `simai.smart-vocabulary` 1.1.5. Così la stessa azione ha lo stesso nome in tutti i componenti e Studio e le porte host condividono lo stesso lessico.

## Che cosa indica il nome di un tag

- Il nome procede dal generale al particolare: `sf-[kit]-<famiglia>[-<variante>]`. **La famiglia precede la variante**, come in `sf-button-icon`, `sf-input-date`, `sf-menu-context`, `sf-header-page` e `sf-view-table`.
- La **famiglia** indica che cosa rappresenta il componente: `button`, `input`, `menu`, `header`, `view` o `slider`. Il componente principale prende il solo nome della famiglia, come `sf-button`, `sf-input`, `sf-menu` e `sf-view`. Gli altri aggiungono la variante. Per esempio: `sf-button`, `sf-button-icon`, `sf-button-copy`, `sf-button-close`.
- Il nome del **kit** precede la famiglia solo se il componente si usa esclusivamente in quel kit, come `sf-admin-menu`, `sf-chat-threads` e `sf-chat-composer`. Un componente condiviso omette il nome del kit.
- Un componente autonomo può costituire da solo una famiglia con un nome di una parola, come `sf-modal` o `sf-tabs`. Componenti con funzioni simili, come percorso di navigazione, indicatore di avanzamento per passi e paginazione, appartengono comunque a famiglie distinte.
- Usa le impostazioni per cambiare l’aspetto. Anche con una presentazione diversa, la tabella resta `sf-view-table`.
- Dopo il prefisso sono ammesse al massimo tre parole.

## Termini da escludere dal nome

| Da evitare | Motivo | Alternativa |
|:---|:---|:---|
| Aspetto o disposizione: compact, horizontal, dark, big | Sono proprietà delle impostazioni e dei template | Usa `sf-admin-menu` con `compact` al posto di `sf-admin-menu-compact` |
| Collocazione o prodotto: `larena`, `bitrix`, `simai`, nomi delle schermate | Il componente può essere riutilizzato in più schermate e prodotti | Assegna un nome che ne descriva la funzione |
| `--`, `__`, `.` | Questi separatori indicano modificatori ed elementi nel markup basato sulle classi, come `.sf-menu--compact` | Separa le parole con un solo trattino |
| Versione | La versione si dichiara nel manifest | Usa il campo `version` |

## Famiglie, prefissi e registro

- Il manifest indica la famiglia del componente, per esempio `"family": "menu"`. Catalogo, documentazione e Studio raggruppano i componenti per famiglia: in questo modo tutti i menu compaiono insieme, indipendentemente dal nome del tag.
- SIMAI Framework e tutti i [kit di componenti](/it/sets/) SIMAI condividono il **prefisso `sf-`**.
- **Ogni famiglia ha un solo proprietario.** Il descrittore del kit elenca le sue famiglie (`admin`, `chat`, `mail`, `view`…). Il registro comune rifiuta un nome già occupato o una famiglia dichiarata da due kit. Vedi [Nomi nei kit](/it/sets/names/).
- **I componenti condivisi appartengono a SIMAI Framework.** Quando più kit usano lo stesso componente, questo passa dal kit originario al Framework come componente smart condiviso. Ciascun kit può usarlo per comporre le sue schermate.
- Un componente sviluppato in un prodotto può passare a un kit o a SIMAI Framework con il prefisso `sf-`. Il nome precedente rimane un alias fino alla scadenza. Per esempio, `sf-chat-composer` è nato in UI Chat ed è passato al kit `chat`.
- Un [pacchetto di un partner o di un progetto](/it/guide/smart-components/packages/) usa un prefisso proprio. Il prefisso `sf-` è riservato.
- Il controllo cerca i riferimenti non ammessi a prodotti, posizioni e aspetto nell’elenco `naming-words.json` distribuito con lo standard.
- Le parti interne a una composizione hanno **ruoli**, per esempio `search`, `list` e `source`. I nomi dei ruoli hanno significato solo nella composizione e sono indipendenti dai tag.

## Ruoli nella schermata di un record

Una sezione del pannello di amministrazione di Larena, una finestra di chat e una casella di posta sono schermate che gestiscono record. Ogni prodotto usa i ruoli che gli servono.

| Ruolo | Funzione | Esempi attuali |
|:---|:---|:---|
| `source` | Richiede dati all’host attraverso una porta usando `collection`, `query`, `filters`, `sort` e `page`. Applica solo la risposta più recente (`concurrency: latest`), determina lo stato dei dati e segnala con eventi gli aggiornamenti non richiesti e l’andamento dei flussi | Porte delle viste dati e proprietà, porta della chat |
| `search` | Ricerca testuale | Ricerca nella tabella e nel menu di amministrazione |
| `filter` | Condizioni sui record | Filtri della tabella |
| `list` | Visualizza i record. Consente di aprirne uno o selezionarne diversi | `sf-view-table`, `sf-view`, `sf-chat-threads` |
| `pagination` | Gestisce la pagina, il numero di record per pagina e la barra delle azioni in blocco | `sf-pagination` |
| `feed` | Aggiunge le voci nuove in fondo e carica le precedenti su richiesta | `sf-list-feed` |
| `record` | Visualizza e modifica un record | `sf-view-properties` |
| `actions` | Offre comandi per la selezione o per un singolo record | Barra degli strumenti, azioni di riga |
| `composer` | Crea un record | Campo di composizione di UI Chat |
| `confirm` | Chiede conferma prima di una modifica e restituisce un’impronta | `sf-confirm-change` |
| `navigation` | Indica la posizione corrente e consente di cambiare sezione | `sf-admin-menu` |

## Chiavi dei dati della schermata

| Chiave | Tipo | Etichetta | Ruolo a cui appartiene di norma |
|:---|:---|:---|:---|
| `query` | string | Testo di ricerca | search |
| `filters` | object | Filtro | filter |
| `sort` | Elenco `[{key, direction}]`, con `direction` uguale a `asc` o `desc` e la colonna principale per prima | Ordinamento | list. Una modifica dell’utente è una richiesta. L’host scrive l’ordinamento |
| `sort-hint` | object | Indicazione di ordinamento | source |
| `page` | number, a partire da 1 | Pagina | pagination. Una nuova query conserva la pagina corrente. Una regola su `data.query` può tornare alla prima pagina. Per la paginazione con cursore si legge la chiave `cursor` del record |
| `page-size` | number | Record per pagina | pagination |
| `items` | list | Record | source |
| `total` | number o null | Numero di record | source |
| `total-exact` | boolean | Conteggio esatto | source |
| `has-more` | boolean | Altri risultati disponibili | source |
| `state` | state | Stato | source |
| `capabilities` | list | Funzionalità disponibili | source. Il controllo compare solo se l’host dichiara la funzionalità |
| `selected` | string | ID del record | list |
| `selection` | list of string | ID dei record | list |
| `record` | object | Record | source |
| `address` | string | Indirizzo | source |
| `saved-view` | `{id, layer, target}` | Vista salvata | list. I livelli sono `package`, `shared` e `personal`. Lo standard riserva il nome `view` |
| `settings` | `{layer, …}` | Impostazioni | list |
| `draft` | object | Bozza | composer o record |
| `unread` | number | Non letti | source |
| `caption` | string | Didascalia | source |
| `message` | string | Messaggio del server | source |
| `reason` | string | Motivo | source |

Per le chiavi del singolo record, vedi [Record, righe e nodi](/it/guide/smart-components/entries/).

## Nomi degli eventi

- Una richiesta usa `<tag>-<verbo>`, un evento che segnala un’azione conclusa usa `<tag>-<verbo>ed`. Entrambi includono il **tag del componente**, come `sf-view-properties-close`, `sf-view-table-apply`, `sf-chat-threads-open` e `sf-view-properties-saved`. Se cambia il tag, cambiano anche gli eventi. Fino alla scadenza del vecchio tag, il componente emette ogni evento con il nome nuovo e poi con quello precedente. I componenti dei partner usano il proprio tag, per esempio `acme-map-pick`.
- Nel manifest dichiara il verbo (`close`, `saved`). La compilazione ne ricava il nome dell’evento DOM.
- Gli eventi di flusso mantengono il proprio nome. Per esempio, `chunk` segnala che è arrivata una parte del flusso, pur non essendo un participio passato (`sf-message-log-chunk`).
- I nomi dei ruoli (`list`, `record`) compaiono nel manifest e in Studio. Il nome dell’evento DOM usa il tag, così chi sviluppa l’host può risalire al componente con una ricerca nel codice.
- Ometti il suffisso `-intent` e i due punti.
- Un evento fornito da un tratto condiviso prende il nome del tratto, per esempio `sf-field-reset` con `tag` in `detail`.
- Se il componente comunica tramite una porta host, il risultato arriva già nella risposta. Emetti anche un evento solo quando uno script della pagina ne ha bisogno.

## Verbi

Il verbo indica una **richiesta** («elimina»). Il componente invia la richiesta e la sorgente o l’host esegue l’operazione. L’evento che ne comunica l’esito usa il participio passato (`deleted`, `saved`) e contiene il risultato.

| Verbo | Contenuto | Etichetta | Operazione sulla porta |
|:---|:---|:---|:---|
| `open` | `{id}` | Apri | `record.open`, `conversation.open`, `view.open` |
| `open-full` | `{id}` | Apri per intero | `list.open`. Senza porta, usa `address` |
| `close` | `{reason, unsaved}`, annullabile | Chiudi | — |
| `cancel` | — oppure `{id}` per un flusso | Annulla | —. In un pannello usa `close {reason: cancelled}`. In un flusso chiede all’host di interrompere la scrittura (`reply-cancel` sulla porta della chat) |
| `toggle` | `{id?}` | Alterna | — |
| `expand` | `{id}` | Espandi | `tree.expand` |
| `select` | `{ids}` | Seleziona | — |
| `refresh` | — | Aggiorna | `query.change` |
| `count` | — | Conta | `query.count` |
| `load-more` | `{direction: after o before, parent?}` | Mostra altri | `query.change`, `tree.expand {cursor}`, `history.older` |
| `save` | `{id?, values, revision}` | Salva | `record.mutate {action_id: edit}`, `group.save`, `record.save` e altre |
| `delete` | `{ids, revisions}` | Elimina | `record.mutate {action_id: delete}`, `record.delete` e altre |
| `targets` | `{id}` | Destinazioni disponibili | `node.targets` |
| `create` | `{kind?, parent?}` | Crea | `view.create_record`, `record.create`, `conversation.create` |
| `rename` | `{id, title}` | Rinomina | `conversation.rename` |
| `archive` | `{ids}` | Archivia | `conversation.archive` |
| `restore` | `{ids}` | Ripristina | `conversation.archive` (disattiva) |
| `move` | `{ids, parent, before, revisions}` | Sposta | `tree.move_targets` |
| `apply` | `{action, scope: entry, selection o filter, ids?, revisions?}` | Applica | `bulk.apply_selected`, `bulk.apply_under_filter` |
| `reset` | — | Reimposta | — |
| `query` | `{query}`: l’intera query, con filtro, ricerca, ordinamento e pagina | Modifica la query | `query.change` |
| `navigate` | `{id, href}` | Vai a | Navigazione tramite `admin-navigation-port` |
| `download` | `{id}` | Scarica | Download del file |
| `rejected` (evento di esito) | `{files, reason}` | Rifiutato | —. Il componente ha rifiutato il file prima della scrittura |
| `submit` | `{values, client-key}` | Invia | `message.send` |
| `retry` | `{key}` | Riprova | `message.retry`, `file.retry` |
| `read` | `{id}` | Segna come letto | `message.read` |
| `rate` | `{id, value, reason?}` | Valuta | `message.rate` |
| `attach` | `{files}` | Allega | Caricamento del file |
| `detach` | `{id o key}` | Rimuovi allegato | Rimozione del file |
| `answer` | `{accepted, digest?}` | Rispondi | `proposal.decide` |
| `settle` | `{id, answer, record?}` | Concludi la modifica del record | —. Risposta dell’host alla modifica del record |
| `minimize` | — | Riduci a icona | — |
| `reset` di un campo | `{tag, value, inherited-value, name}`, evento annullabile `sf-field-reset` | Ripristina il valore ereditato | — |

Con `refresh` rileggi i dati. Con `retry` ripeti una singola modifica usando la stessa chiave. [Dati dal server](/it/guide/smart-components/data/#modifiche-e-conflitti) descrive i verbi che modificano i dati dell’host e il contenuto di ciascuna richiesta.

Le risposte dell’IA, i caricamenti di file e le operazioni di lunga durata condividono gli stessi eventi di flusso: `begun` (avviato), `chunk` (parte ricevuta), `completed` (completato), `failed` (non riuscito) e `cancelled` (annullato). L’ordine è descritto in [Flussi](/it/guide/smart-components/data/#flussi).

## Verbi specifici del componente

Un componente può dichiarare un verbo proprio quando il vocabolario non ne contiene uno con quel significato. Dichiaralo nel manifest insieme alla sua etichetta. La validazione rifiuta i sinonimi di un verbo già presente. Usa la forma base per la richiesta e il participio passato (`-ed`) per l’esito. Le notifiche che duplicano fasi del rendering, come `ready` e `update`, non sono eventi dell’interfaccia.

| Nome precedente | Nuovo nome |
|:---|:---|
| `sf-table-query-intent` | `sf-view-table-query` |
| `sf-table-tree-toggle`, `sf-table-tree-more` | `sf-view-table-expand`, `sf-view-table-load-more` |
| `sf-table-tree-intent` | `sf-view-tree` |
| `sf-table:column-settings-change` | `sf-view-table-save {kind: columns}` |
| `sf-sortable-intent` | `sf-sortable-move` |
| `sf-tree:activate`, `sf-tree:selection-change` | `sf-tree-open`, `sf-tree-select` |
| `sf-menu:navigate` | `sf-menu-navigate` |
| `sf-download-file:click` | `sf-file-download-download` |
| `sf-file-upload:select`, `:remove`, `:reject` | `sf-file-upload-attach`, `-detach`, `-rejected` |
| `sf-file-upload:file-complete`, `:file-error`, `:complete` | `sf-file-upload-completed {id}` (fine del flusso), `-failed {id, reason}`, `-finished` |
| `sf-image-field:reject`, `:remove` | `sf-input-image-rejected`, `-detach` |
| `sf-code-input:complete` | `sf-input-code-completed` |
| `sf-hide-show:change`, `sf-theme-change` | `change` |
| `drawer:snap` | `sf-drawer-snapped {point}` |
| `drawer:ready`, `drawer:update` | Rimossi senza sostituzione |
| `sf-admin-menu-intent` | `sf-admin-menu-<verbo>` in base a `detail.intent` |
| `sf-chat-send`, `sf-chat-stop` | `sf-chat-composer-submit`, `sf-chat-composer-stop`, dal tag del campo di composizione |

La chat aggiunge i verbi `check` e `stop` e il campo del record `wait`, definiti dalla porta `simai.chat-port` 1.0.0. La richiesta `stop {conversation, id?}` significa «smetti di attendere». Il campo `wait` ammette `delayed`, `stopped`, `network` e `none`.

## Termini per i dati

Usa i termini del glossario come etichette dei campi scambiati e dei parametri. Studio usa le stesse etichette per abbinarli:

testo, testo di ricerca, numero, numero di record, conteggio esatto, sì/no, data, valore, ID del record, ID dei record, record, elenco di record, stato, pagina, ordinamento, indicazione di ordinamento, filtro, vista, impostazioni, funzionalità disponibili, indirizzo, messaggio, messaggi, messaggio del server, motivo, conversazione, conversazioni, file, elenco di file, utente, bozza, chiave del record, versione, invio, eliminato, non letti, didascalia, padre, posizione, contiene elementi figli, espanso, altri risultati disponibili, attivo, nome nel modulo, valore ereditato, ereditato, origine della modifica, non disponibile, sola lettura, errore del campo, record corrente, selezione, azioni consentite, modificabile, livello, percorso, continuazione, concludi la modifica del record, motivo della chiusura, modifiche non salvate, risposta dell’utente, vista salvata, codice del termine, direzione, record per pagina.

## Alias dei nomi precedenti

**Tag.** La [guida all’aggiornamento](/it/guide/connection/updating/) elenca i tag rinominati nel novembre 2026, tra cui `sf-table` → `sf-view-table` e `sf-datepicker` → `sf-input-date`. Il tag precedente funziona fino al **2027-01-01**. La console indica il nome da usare al suo posto.

**Chiavi dei testi.** Nei file di lingua e in `SF.language.register()` separa le parole con un trattino, per esempio `pages-label` e `show-more-text`. Fino al **2026-12-01**, `sf-pagination` accetta anche le vecchie chiavi in camelCase, come `pagesLabel`. Sugli altri componenti la vecchia chiave non modifica il testo.

**Ombre.** Il nome indica la posizione anziché un numero, per esempio `shadow-raised` e `--sf-shadow-overlay`. I nomi precedenti funzionano fino al **2027-01-01**. La tabella in [Aggiornamento](/it/guide/connection/updating/#nuovi-nomi-delle-ombre) indica la corrispondenza.

**Eventi e chiavi** interessati dalla prima migrazione (ottobre 2026):

Quando una famiglia adotta i nuovi nomi, ogni nome precedente diventa un alias con una scadenza. Il livello di compatibilità emette prima il nuovo evento e poi i precedenti. Gli eventi condividono lo stesso `detail` e un’unica cancellazione. Ogni alias registra `since` e `remove_after`. Superata la scadenza viene considerato `expired`.

| Voce | Valore |
|:---|:---|
| Nomi interessati | 72: 52 già definiti, 10 già presenti in SIMAI Framework, 8 definiti dal vocabolario benché assenti dai piani e 2 rimossi senza sostituzione |
| Stesso `detail` | 61 casi. In altri 8 si aggiungono campi e in 3 un vecchio nome viene suddiviso in più eventi |
| Eventi annullabili | 12. Annullare uno dei due nomi annulla anche l’altro |
| `since` | 2026-10-26 |
| `remove_after` | 2026-12-01. Gli alias rimangono almeno 30 giorni e vengono rimossi il primo giorno del mese |

Gli host ui-admin, bx-simai.main, bx-simai.property e Larena ascoltano complessivamente sedici nomi precedenti. Avvisa chi gestisce gli host prima della scadenza. `populated` resta un alias di `ready`.

Anche le chiavi e gli eventi di esito hanno alias con scadenza (`since` 2026-10-27, `remove_after` 2026-12-01). La sorgente e la tabella leggono entrambe le forme. Il manifest dichiara solo quelle nuove:

| Forma precedente | Nuova forma |
|:---|:---|
| Chiave `view` | `saved-view` |
| Voce di ordinamento `{field, dir}` | `{key, direction}` |
| Oggetto `page` con `{number, size}` | Valori numerici `page` e `page-size` |
| Oggetto `page` con `{cursor}` | Chiave del record `cursor` |
| Evento di avvio del flusso `started` | `begun` |

Restano fuori dal vocabolario i nomi che non sono verbi della schermata dei record: `sf-updated`, `sf-after-render`, `sf-region-load`, `sf-props-change` e `sf-notification`. Gli indicatori di digitazione e presenza, le conferme di lettura del destinatario e le reazioni sono riservati per usi futuri. L’avanzamento di un’attività lunga viene segnalato dal suo flusso con `chunk {id, done, total}`. Il nome `progress` non viene usato.

**Dimensioni dello spinner in pixel.** Fino al 2026-12-01, `<sf-spinner>` legge gli attributi `width`, `height`, `stroke-width` e `dot-radius`. Lo spinner basato sulle classi legge `data-width`, `data-height`, `data-stroke-width` e `data-dot-radius`; i parametri del costruttore corrispondenti sono `width`, `height`, `strokeWidth` e `dotRadius`. Se è presente uno di questi valori, lo spinner viene disegnato in pixel e compare in `SF.deprecations.list()`. Passa a un livello di dimensione tramite `size` o la classe `sf-loader--size-…`.

**Nomi esterni ai manifest.** Su `<sf-admin-menu>` il metodo `setHostPort` è un alias di `connectPort`. Fino al 2026-12-01 restano disponibili la richiesta `sf-host-port-request`, alla quale la pagina rispondeva fornendo una porta, e il campo `base_revision` al posto di `baseRevision` negli eventi delle impostazioni del menu. Fino alla stessa data `data-sf-drawer-container` viene letto come `data-sf-overlay-container` (voce `attribute-overlay-container` del registro).

**Componente in dismissione.** `<sf-theme-generator>` funziona fino al **2027-01-01**. Sostituiscilo con il [campo colore](/it/smart/forms/color/#colore-del-marchio), usando `<sf-input-color variant="brand">` nella schermata Aspetto e `variant="theme"` nell’intestazione del sito. L’evento `change` del campo trasmette gli stessi `theme`, `variables` e `css` del generatore. Nel generatore, `sf-theme-generator-change` e `sf-theme-change` sono i nomi precedenti di `change`; `sf-theme-generator-apply` e `sf-theme-apply` sono i nomi precedenti di `sf-theme-generator-committed`. Questi alias vengono emessi fino al 2026-12-01.

### Flusso dei messaggi: `sf-message-log`

Nel pacchetto `pro`, `<sf-message-log>` è il nome precedente del [feed](/it/smart/content/list-feed/) `<sf-list-feed>`. Tutti i nomi precedenti funzionano fino al 2027-01-01 e vengono segnalati in `SF.deprecations`. La console segnala una sola volta il primo `<sf-message-log>` della pagina.

| Nome precedente | Nome del feed |
|:---|:---|
| `<sf-message-log>` | `<sf-list-feed>` |
| `messages` | `items` |
| `setMessages(messages, {hasMore})` | `setItems(items, {hasMore})` |
| `prependMessages(messages, {hasMore})` | `prependItems(items, {hasMore})` |
| `renderMessage(message, context)` | `renderItem(entry, context)`. In `context`, `feed` sostituisce `log` |
| `announceMessage(message, context)` | `announceItem(entry, context)` |
| `sf-message-log-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` | `sf-list-feed-load-more`, `-begun`, `-chunk`, `-completed`, `-failed`, `-cancelled` |
| `setHasMore(value)` | Impostazione `has-more` (`hasMore`) |
| `isNearBottom()` | `isAtLatest()` |
| `cl-message-log` | `cl-list-feed` |
| `--sf-message-log-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` | `--sf-list-feed-column-width`, `-inset`, `-run-gap`, `-turn-gap`, `-fade-size` |

Ogni evento del feed viene emesso anche con il nome precedente e lo stesso `detail`. Un solo `preventDefault()` annulla entrambi. Fino al 2026-12-01 funzionano anche gli alias più vecchi: `sf-message-log-load-earlier` per `-load-more`, i campi del messaggio `pending` e `author_name` per `growing` e `author-name`, e `remove(id)` per `detach(id)`. Aggiorna gli stili della pagina da `.sf-message-log`, `.sf-message-log__*` e `--sf-message-log--*` a `.sf-list-feed`, `.sf-list-feed__*` e `--sf-list-feed--*`.

### Nomi precedenti per componente

Questa sezione deriva dai manifest della distribuzione `ui-22467e65a6a9` e dei pacchetti e viene aggiornata insieme a essi. Il nome precedente funziona fino alla data indicata nell’ultima colonna ed è segnalato in `SF.deprecations`. Nel nuovo markup usa il nome della prima colonna.

#### `<sf-accordion>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-accordion-toggle` | `sf-accordion:toggle` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-admin-menu>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-admin-menu-refresh` | `sf-admin-menu-intent` | Attivo come alias | — |

#### `<sf-alert>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `variant` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="clear"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-alert--error` | `sf-alert--danger` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-alert--neutral` | `sf-alert--clear` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Metodo `dismiss()` | `close()` | Attivo come alias | — |

#### `<sf-alert-bar>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `items.level="error"` | `items.level="danger"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-alert-bar--error` | `sf-alert-bar--danger` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `--sf-alert-bar-error-background-color` | `--sf-alert-bar-danger-background` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-avatar>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `hue` | `tone` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `tone="pink"` | `tone="rose"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `hue="pink"` | `hue="rose"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `tone="purple"` | `tone="violet"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-background-color="var(--sf-on-surface-variant)"` | `--sf-avatar-offline-background-color="var(--sf-surface-place)"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `--sf-avatar-offline-overlay="none"` | `--sf-avatar-offline-overlay="linear-gradient(var(--sf-on-surface-disabled) 0 0)"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-avatar-group>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `sf-avatar-group--size-1/4` | `sf-avatar-group--size-xs` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/3` | `sf-avatar-group--size-sm` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-avatar-group--size-1/2` | `sf-avatar-group--size-md` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `fields` | `data` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-badge>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status` | `scheme` — solo i valori `info`, `success`, `warning`, `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-badge--error` | `sf-badge--danger` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `icon-only` | `compact` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-badge--icon-only` | `sf-badge--compact` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="tonal" (oppure senza appearance: tonal è il valore predefinito)` | `appearance="main" (con un colore diverso da error)` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-breadcrumbs>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-breadcrumbs-press` | `sf-breadcrumb-click` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-button>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `icon-start` | `icon-left` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `icon-end` | `icon-right` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-button--link` | `sf-button--ghost` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `appearance="link"` | `appearance="ghost"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `status="danger"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="on-surface-variant"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-button--danger` | `sf-button--error` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-button--ghost` | `sf-button--link` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface"` | `scheme="secondary"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-button--on-surface` | `sf-button--secondary` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-button--tonal sf-button--on-surface` | `sf-button--surface` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-button-copy>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance="ghost"` | `appearance="link"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-button-copy-copied` | `sf-copy` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-button-copy-copy-failed` | `sf-copy-error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-button-copy-copied` | `sf-copy-button-copied` | Attivo come alias | — |
| Evento `sf-button-copy-copy-failed` | `sf-copy-button-copy-failed` | Attivo come alias | — |

#### `<sf-button-icon>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `kind` | `variant` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing="compact"` | `tightness="low"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing="comfortable"` | `tightness="high"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing="spacious"` | `tightness="highest"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="danger"` | `status="error"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="ghost"` | `appearance="link"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="tonal"` | `appearance="surface"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `scheme="on-surface-variant"` | `scheme="secondary"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="tonal"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-chat-composer>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-chat-composer-submit` | `sf-chat-send` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-composer-stop` | `sf-chat-stop` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-composer-attach` | `sf-chat-files` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-composer-detach` | `sf-chat-action` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-interlocutor>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-chat-interlocutor-select` | `sf-chat-interlocutor` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-chat-message>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-chat-message-retry` | `sf-chat-action` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `display` | `view` | Attivo come alias | 2026-12-01 |

#### `<sf-chat-threads>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-threads-open` | `sf-thread-list-select` | Attivo come alias | — |
| Evento `sf-chat-threads-restore` | `sf-thread-list-unarchive` | Attivo come alias | — |
| Evento `sf-chat-threads-apply` | `sf-thread-list-action` | Attivo come alias | — |
| Evento `sf-chat-threads-toggle` | `sf-thread-list-view` | Attivo come alias | — |
| Evento `sf-chat-threads-create` | `sf-thread-list-create` | Attivo come alias | — |
| Evento `sf-chat-threads-open` | `sf-thread-list-open` | Attivo come alias | — |
| Evento `sf-chat-threads-rename` | `sf-thread-list-rename` | Attivo come alias | — |
| Evento `sf-chat-threads-archive` | `sf-thread-list-archive` | Attivo come alias | — |
| Evento `sf-chat-threads-restore` | `sf-thread-list-restore` | Attivo come alias | — |
| Evento `sf-chat-threads-apply` | `sf-thread-list-apply` | Attivo come alias | — |
| Evento `sf-chat-threads-load-more` | `sf-thread-list-load-more` | Attivo come alias | — |
| Evento `sf-chat-threads-toggle` | `sf-thread-list-toggle` | Attivo come alias | — |

#### `<sf-chat-window>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-chat-window-open` | `chat-port:open` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-load-more` | `chat-port:older` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-submit` | `chat-port:send` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-retry` | `chat-port:retry` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-save` | `chat-port:edit` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-delete` | `chat-port:delete` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-read` | `chat-port:read` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-rate` | `chat-port:rate` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-retry` | `chat-port:file-retry` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-answer` | `chat-port:decide` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-check` | `chat-port:check` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-stop` | `chat-port:stop` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-create` | `chat-port:create` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-rename` | `chat-port:rename` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-archive` | `chat-port:archive` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-select` | `chat-port:interlocutor` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-open` | `chat-window:view` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-load-more` | `chat-window:more` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-query` | `chat-window:search` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-pin` | `chat-window:pin` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-attach` | `chat-window:attach` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-detach` | `chat-window:detach` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-open` | `chat-window:files` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-chat-window-delete` | `chat-window:file-remove` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-checkbox>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `invalid` | `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-confirm>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status` | `destructive` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Si aggiungono `state="waiting"` e l’attributo `waiting-text` | Stati esistenti: `open`, `pending`, `accepted`, `declined`, `expired` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-confirm-change>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Si aggiungono `state="waiting"` e l’attributo `waiting-text` | Stati esistenti: `open`, `pending`, `accepted`, `declined`, `expired` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-confirm-change-answer` | `sf-change-confirm-accept` | Attivo come alias | — |
| Evento `sf-confirm-change-answer` | `sf-change-confirm-decline` | Attivo come alias | — |
| Evento `sf-confirm-change-expired` | `sf-change-confirm-expire` | Attivo come alias | — |
| Evento `sf-confirm-change-answer` | `sf-change-confirm-answer` | Attivo come alias | — |
| Evento `sf-confirm-change-expired` | `sf-change-confirm-expired` | Attivo come alias | — |

#### `<sf-contents>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `layout="sheet"` | `layout="compact"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-drawer>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `size="1/2"` | `size="small"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size="1"` | `size="medium"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="large"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `placement="inline-start"` | `placement="left"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `placement="inline-end"` | `placement="right"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-drawer-open` | `drawer:before-open` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-drawer-opened` | `drawer:after-open` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-drawer-close` | `drawer:before-close` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-drawer-closed` | `drawer:after-close` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-drawer-snapped` | `drawer:snap` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-dropdown>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `appearance="bordered"` | `appearance="outlined"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance=band fill="--sf-surface-container-low (8)"` | `appearance=band fill="--sf-surface-container (12)"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `change` | `sf-dropdown:change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-field-reset` | `sf-field:reset` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-editor-inline>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-editor-inline-input` | `sf-inline-edit-input` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-editor-inline-change` | `sf-inline-edit-commit` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-editor-inline-cancel` | `sf-inline-edit-cancel` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-editor-inline-input` | `sf-inline-editor-input` | Attivo come alias | — |
| Evento `sf-editor-inline-change` | `sf-inline-editor-change` | Attivo come alias | — |
| Evento `sf-editor-inline-cancel` | `sf-inline-editor-cancel` | Attivo come alias | — |

#### `<sf-editor-overlay>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-editor-overlay-apply` | `sf-composition-overlay-action` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-editor-overlay-change` | `sf-composition-overlay-edit` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-editor-overlay-select` | `sf-composition-overlay-select` | Attivo come alias | — |
| Evento `sf-editor-overlay-apply` | `sf-composition-overlay-apply` | Attivo come alias | — |
| Evento `sf-editor-overlay-insert` | `sf-composition-overlay-insert` | Attivo come alias | — |
| Evento `sf-editor-overlay-move` | `sf-composition-overlay-move` | Attivo come alias | — |
| Evento `sf-editor-overlay-change` | `sf-composition-overlay-change` | Attivo come alias | — |
| Evento `sf-editor-overlay-open` | `sf-composition-overlay-open` | Attivo come alias | — |

#### `<sf-empty-state>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-file-download>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `file-type` | `icon` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-file-download-request` | `sf-download-file:click` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-download-request` | `sf-download-file-download` | Attivo come alias | — |
| Evento `sf-file-download-retry` | `sf-download-file-retry` | Attivo come alias | — |
| Evento `sf-file-download-request` | `sf-file-download-download` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-file-download-request` | `sf-download-file-request` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-file-download-cancel` | `sf-download-file-cancel` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-file-preview>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `kind` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `file-size` | `size` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `kind="auto"` | `kind="default"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `target=""" (default, same tab)"` | `target="_blank (default)"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-file-preview-download` | `sf-file-preview:download` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-preview-detach` | `sf-file-preview:remove` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `file-name` | `name` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-file-upload>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `size="1/2"` | `size="1/3"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-finished` | `sf-file-upload:complete` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-attached` | `sf-file-upload:file-add` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-completed` | `sf-file-upload:file-complete` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-failed` | `sf-file-upload:file-error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-rejected` | `sf-file-upload:reject` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-detach` | `sf-file-upload:remove` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-retry` | `sf-file-upload:retry` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-file-upload-attach` | `sf-file-upload:select` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-form>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `fields[].width="short"` | `fields[].width="s"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `fields[].width="medium"` | `fields[].width="m"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-gallery>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `lightbox-class` | `root-class` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `change` | `sf-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-gallery-closed` | `sf-close` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-gallery-opened` | `sf-open` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| — | `modal-id` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `text` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `arrows` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `dots` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `thumbs` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `space-between` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `speed` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `button-type` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `button-size` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `dots-type` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `dots-size` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `thumbs-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `thumb-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `slide-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `inline-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `overlay` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `show-header` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `show-close` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `close-on-esc` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `close-on-overlay` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `preserve-scroll-gap` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `position` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `fullscreen` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `width` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `height` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `blur-type` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `overlay-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `close-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `surface-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `surface-padding` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `panel-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `header-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `body-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `content-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `footer-class` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `getModal()` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2026-12-01 |
| — | `getInlineSlider()` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2026-12-01 |
| — | `getLightboxSlider()` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-header-page>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-header-page-toggle` | `sf-page-header-star` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-header-page-toggle` | `sf-page-header-toggle` | Attivo come alias | — |

#### `<sf-header-site>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `collapse <step> fit`: dal livello indicato la barra occupa una sola riga secondo l’ordine C372 | `collapse <step>`: il menu di navigazione sf-menu sposta da solo le sezioni in «Altro» mentre gli strumenti rimangono visibili per intero | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-header-site-open` | `sf-site-header-open` | Attivo come alias | — |
| Evento `sf-header-site-opened` | `sf-site-header-opened` | Attivo come alias | — |
| Evento `sf-header-site-close` | `sf-site-header-close` | Attivo come alias | — |
| Evento `sf-header-site-closed` | `sf-site-header-closed` | Attivo come alias | — |

#### `<sf-help-mark>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-help-mark-opened` | `sf-help-mark-open` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-help-mark-closed` | `sf-help-mark-close` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-icon>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `type="outlined"` | `type="rounded"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="sharp"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `type="outlined"` | `type="shape"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3""` | `size="1"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/2""` | `size="2"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1""` | `size="3"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (14 has no ladder step; 16 is the smallest)"` | `size="1/2"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/3" (12 has no ladder step; 16 is the smallest)"` | `size="1/3"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `size="data-sf-icon-scale="ladder" size="1/4" (12, kept)"` | `size="1/4"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-input>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size="1/2"` | `size="1/3"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size="2"` | `size="3"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-field-reset` | `sf-field:reset` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `icon-start` | `left-icon` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `text-end` | `right-text` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-code>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-input-code-completed` | `sf-code-input:complete` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-input-code-completed` | `sf-code-input-completed` | Attivo come alias | — |
| `invalid` | `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-color>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-field-reset` | `sf-field:reset` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-country>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `fixed-country` | `multi-country="false"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `fixed-mask` | `use-country-masks="false"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `hide-code` | `show-code="false"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `eager-flags` | `lazy-flags="false"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-input-date>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `icon-start` | `left-icon` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `size` | `input-size` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance` | `input-type` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `change` | `sf-datepicker-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `change` | `sf-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-image>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-input-image-attach` | `sf-image-field:select` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-input-image-detach` | `sf-image-field:remove` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-input-image-rejected` | `sf-image-field:reject` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-input-image-attach` | `sf-image-field-attach` | Attivo come alias | — |
| Evento `sf-input-image-detach` | `sf-image-field-detach` | Attivo come alias | — |
| Evento `sf-input-image-library` | `sf-image-field-library` | Attivo come alias | — |
| Evento `sf-input-image-rejected` | `sf-image-field-rejected` | Attivo come alias | — |
| `invalid` | `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-lookup>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-input-lookup-create` | `sf-lookup-create` | Attivo come alias | — |

#### `<sf-input-quantity>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-field-reset` | `sf-field:reset` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-input-quantity-remove` | `sf-quantity-remove` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `invalid` | `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-input-textarea>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `type` | Accettato per compatibilità | — |
| Evento `sf-field-reset` | `sf-field:reset` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spell-check` | `spellcheck` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `invalid` | `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-language>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `labels="code"` | `compact` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `shrink="code": code and arrow while data-shrunk` | `the code trigger never shrinks` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-list>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-pagination appearance="more"` | `has-more` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `requestMore()` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `moreFailed()` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `sf-list-load-more` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-list-attention>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `data-sf-density` | `size` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-list-description>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `.sf-list-description-empty in --sf-on-surface-not-set` | `.sf-list-description-empty in the label's colour` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-list-item>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `kind` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-list-item-open` | `sf-list-item-activate` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-list-timeline>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `data-sf-density` | `density` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-mail-library>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `groups="layout"` | `groups="structure"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-menu>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance="rail"` | `appearance="compact"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-menu--rail` | `sf-menu--compact` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `first-level="rail"` | `appearance="rail"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-menu-navigate` | `sf-menu:navigate` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-menu-toggle` | `sf-menu:toggle` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-menu-context>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `entries.status="danger"` | `entries.status="error"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-menu-context-select` | `sf-context-menu-select` | Attivo come alias | — |
| Evento `sf-menu-context-change` | `sf-context-menu-change` | Attivo come alias | — |
| Evento `sf-menu-context-changed` | `sf-context-menu-changed` | Attivo come alias | — |
| Evento `sf-menu-context-reset` | `sf-context-menu-reset` | Attivo come alias | — |
| Evento `sf-menu-context-open` | `sf-context-menu-open` | Attivo come alias | — |
| Evento `sf-menu-context-opened` | `sf-context-menu-opened` | Attivo come alias | — |
| Evento `sf-menu-context-close` | `sf-context-menu-close` | Attivo come alias | — |
| Evento `sf-menu-context-closed` | `sf-context-menu-closed` | Attivo come alias | — |
| Evento `sf-menu-context-search` | `sf-context-menu-search` | Attivo come alias | — |
| Evento `sf-menu-context-tab` | `sf-context-menu-tab` | Attivo come alias | — |
| — | `position` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | — |
| — | `tooltip` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | — |
| — | `tabs` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-modal>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `sf-modal--position-center` | `sf-modal--positon-center` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-left` | `sf-modal--positon-left` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-right` | `sf-modal--positon-right` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-start` | `sf-modal--positon-inline-start` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-inline-end` | `sf-modal--positon-inline-end` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-top` | `sf-modal--positon-top` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-modal--position-bottom` | `sf-modal--positon-bottom` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-closed` | `modal:after-close` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-minimized` | `modal:after-hide` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-opened` | `modal:after-open` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-expanded` | `modal:after-show` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-close` | `modal:before-close` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-minimize` | `modal:before-hide` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-open` | `modal:before-open` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-expand` | `modal:before-show` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-content-upload` | `modal:before-content-upload` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-modal-content-uploaded` | `modal:after-content-upload` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `backdrop-blur` | `blur` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `minimizable` | `hide` | Attivo come alias | 2026-12-01 |
| `dismissible` | `unclose` | Attivo come alias | 2026-12-01 |

#### `<sf-pager>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance="sf-wizard"` | `appearance="steps"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-pagination>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance="field"` | `appearance="(none)"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="more"` | `top` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-pagination-apply` | `sf-action-apply` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-pagination-action-change` | `sf-action-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-pagination-action-for-all-change` | `sf-action-for-all-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-pagination-count` | `sf-count-request` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-pagination-change` | `sf-page-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-pagination-size-change` | `sf-page-size-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-pagination-selection-clear` | `sf-selection-clear` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-pagination-load-more` | `sf-show-more` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| — | `bottom` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `top-class` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `bottom-class` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `pages-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `total-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `selected-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `selected-count` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `page-sizes` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `show-page-size` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `show-actions` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `actions` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `action` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `action-apply-text` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `show-action-for-all` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `action-for-all` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `action-for-all-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `actions-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `action-choose-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `actions-region-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `clear-selection-label` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-size-change` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-selection-clear` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-change` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-action-for-all-change` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |
| — | `sf-pagination-apply` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-popover>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `surface-role` | `role` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-profile-picker>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-profile-picker-select` | `sf-profile-select` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-profile-picker-create` | `sf-profile-create` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-profile-picker-rename` | `sf-profile-rename` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-profile-picker-delete` | `sf-profile-delete` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-profile-picker-reset` | `sf-profile-reset` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-progress-bar>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status` | `tone` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `text-position="top"` | `text-position="bottom"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `text-position="inline-end"` | `text-position="right"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-ring>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="(no status)"` | `status="primary"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-run>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `look="row"` | `look="compact"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-progress-scale>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status` | `tone` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="primary"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-radio>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `invalid` | `error` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-resizer>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-resizer-resize` | `sf-resize` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-segmented>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance="track"` | `appearance="segmented"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="buttons"` | `appearance="default"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `height` | `spacing` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `change` | `sf-button-group-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `spacing` | `tightness` | Attivo come alias | — |

#### `<sf-settings>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `head = search (48 / 40 / 40), close in the checks' column` | `head 45 / 41 / 37, close 8 px past the checks` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-skeleton>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `kind` | `variant` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-slider>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `dots-type="primary-container"` | `dots-type="primary-dark"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="primary"` | `dots-type="primary-light"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="light"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-container"` | `dots-type="clear"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `dots-type="surface-inverse"` | `dots-type="dark"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `change` | `sf-slide-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-slider-range>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `value-display` | `label="none\|text\|tooltip"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `precision` | `decimals` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `change` | `sf-range-slider-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `change` | `onSliderChange` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `prefix-text` | `prefix` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| — | `text-position` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | — |

#### `<sf-sortable>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-sortable-move` | `sf-sortable-intent` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-spinner>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `kind` | `variant` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size` | `width` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size` | `height` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size` | `stroke-width` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `size` | `dot-radius` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `kind="arc"` | `kind="breathing"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="comet"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `kind="arc"` | `kind="dots"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-steps>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `items.state="done"` | `items.state="completed"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `items.state="ahead"` | `items.state="default"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `items="items as JSON [{label, state}]"` | `items="label::flag\|label"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `items[i].state = "error"` | `error-step` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-steps-change` | `sf-step-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| — | `separator-icon` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | — |

#### `<sf-switch>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-field-reset` | `sf-field:reset` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-tabs>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `type="underline"` | `type="full"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="outline"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `scheme="(none)"` | `scheme="link"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-tabs-change` | `sf-tab-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| — | `scheme` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-tag>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `kind` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `kind="default"` | `kind="quantity"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `height` | `spacing` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `appearance="outline"` | `appearance="surface"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `sf-tag--appearance-outline` | `sf-tag--appearance-surface` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| `kind="checkbox"` | `kind="(none) as a toggle"` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-tag-close` | `close` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-tile-metric>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-toast>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `status` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="danger"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="error"` | `status="critical"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="neutral"` | `status="default"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `status="info"` | `status="primary"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-toast--neutral` | `sf-toast--default` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `sf-toast--info` | `sf-toast--primary` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `heading` | `title` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-tooltip>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `appearance` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-tree>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `selection="one"` | `selection="single"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `selection="many"` | `selection="multiple"` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-tree-select` | `sf-tree-selection-change` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-tree-move` | `sf-tree-records-drop` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-tree-attach` | `sf-tree-files-drop` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-tree-open` | `sf-tree-item-click` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-tree-toggle` | `sf-tree-item-toggle` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-tree-item>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `kind` | `type` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| Evento `sf-tree-item-open` | `sf-tree-item-click` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |
| `label` | `text` | Attivo, segnalato in `SF.deprecations` | 2026-12-01 |

#### `<sf-view>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| `columns[].list` | `list-roles` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-view-tree` | `sf-table-tree-intent` | Attivo come alias | — |
| Evento `sf-view-open` | `sf-data-view-open` | Attivo come alias | — |
| Evento `sf-view-deleted` | `sf-data-view-deleted` | Attivo come alias | — |
| Evento `sf-view-answer` | `sf-data-view-answer` | Attivo come alias | — |
| Evento `sf-view-state` | `sf-data-view-state` | Attivo come alias | — |
| Evento `sf-view-tree` | `sf-data-view-tree` | Attivo come alias | — |
| Evento `sf-view-files-drop` | `sf-data-view-files-drop` | Attivo come alias | — |
| Evento `sf-view-save` | `sf-data-view-saved-view-intent` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-view-save` | `sf-view-saved-view-intent` | Attivo, segnalato in `SF.deprecations` | 2027-01-01 |
| Evento `sf-view-list-open` | `sf-data-view-list-open` | Attivo come alias | — |

#### `<sf-view-properties>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-view-properties-delete` | `sf-property-view-delete-record` | Attivo come alias | — |
| Evento `sf-view-properties-open` | `sf-property-view-open-record` | Attivo come alias | — |
| Evento `sf-view-properties-close` | `sf-property-view-close` | Attivo come alias | — |
| Evento `sf-view-properties-open-full` | `sf-property-view-open-full` | Attivo come alias | — |
| Evento `sf-view-properties-saved` | `sf-property-view-saved` | Attivo come alias | — |
| Evento `sf-view-properties-failed` | `sf-property-view-failed` | Attivo come alias | — |
| Evento `sf-view-properties-open` | `sf-property-view-open` | Attivo come alias | — |
| Evento `sf-view-properties-delete` | `sf-property-view-delete` | Attivo come alias | — |
| Evento `sf-view-properties-created` | `sf-property-view-created` | Attivo come alias | — |
| Evento `sf-view-properties-cancel` | `sf-property-view-cancel` | Attivo come alias | — |
| Evento `sf-view-properties-state` | `sf-property-view-state` | Attivo come alias | — |
| Evento `sf-view-properties-address-copy` | `sf-property-view-address-copy` | Attivo come alias | — |
| Evento `sf-view-properties-favourite` | `sf-property-view-favourite` | Attivo come alias | — |
| — | `unplaced-hint-text` | Rimosso: non ha effetto, segnalato in `SF.deprecations` | — |
| — | `panel-width` | Precedente: letto per compatibilità, segnalato in `SF.deprecations` | 2027-01-01 |

#### `<sf-view-table>`

| Nome | Nome precedente | Stato | Scadenza |
|:---|:---|:---|:---|
| Evento `sf-view-table-select` | `sf-port-output` | Attivo come alias | — |
| Evento `sf-view-table-apply` | `sf-table-action-intent` | Attivo come alias | — |
| Evento `sf-view-table-save` | `sf-table-column-settings-change` | Attivo come alias | — |
| Evento `sf-view-table-create` | `sf-table-create-intent` | Attivo come alias | — |
| Evento `sf-view-table-query` | `sf-table-query-intent` | Attivo come alias | — |
| Evento `sf-view-table-refresh` | `sf-table-retry` | Attivo come alias | — |
| Evento `sf-view-table-expand` | `sf-table-tree-toggle` | Attivo come alias | — |
| Evento `sf-view-table-load-more` | `sf-table-tree-more` | Attivo come alias | — |
| Evento `sf-view-table-move` | `sf-table-rows-reorder` | Attivo come alias | — |
| Evento `sf-view-table-save` | `sf-table:column-settings-change` | Attivo come alias | — |
| Evento `sf-view-table-save` | `onColumnSettingsChange` | Attivo come alias | — |
| Evento `sf-view-table-search-change` | `onSearchEnd` | Attivo come alias | — |
| Evento `sf-view-table-template-save` | `onTemplateSave` | Attivo come alias | — |
| Evento `sf-view-table-filter-change` | `onFilterUpdate` | Attivo come alias | — |
| Evento `sf-view-table-select` | `sf-table-select` | Attivo come alias | — |
| Evento `sf-view-table-apply` | `sf-table-apply` | Attivo come alias | — |
| Evento `sf-view-table-save` | `sf-table-save` | Attivo come alias | — |
| Evento `sf-view-table-column-settings-reset` | `sf-table-column-settings-reset` | Attivo come alias | — |
| Evento `sf-view-table-create` | `sf-table-create` | Attivo come alias | — |
| Evento `sf-view-table-filter-change` | `sf-table-filter-change` | Attivo come alias | — |
| Evento `sf-view-table-query` | `sf-table-query` | Attivo come alias | — |
| Evento `sf-view-table-refresh` | `sf-table-refresh` | Attivo come alias | — |
| Evento `sf-view-table-search-change` | `sf-table-search-change` | Attivo come alias | — |
| Evento `sf-view-table-sort-change` | `sf-table-sort-change` | Attivo come alias | — |
| Evento `sf-view-table-template-delete` | `sf-table-template-delete` | Attivo come alias | — |
| Evento `sf-view-table-template-save` | `sf-table-template-save` | Attivo come alias | — |
| Evento `sf-view-table-template-select` | `sf-table-template-select` | Attivo come alias | — |
| Evento `sf-view-table-toolbar-action` | `sf-table-toolbar-action` | Attivo come alias | — |
| Evento `sf-view-table-reference-open` | `sf-table-reference-open` | Attivo come alias | — |
| Evento `sf-view-table-expand` | `sf-table-expand` | Attivo come alias | — |
| Evento `sf-view-table-load-more` | `sf-table-load-more` | Attivo come alias | — |
| Evento `sf-view-table-rows-drag` | `sf-table-rows-drag` | Attivo come alias | — |
| Evento `sf-view-table-move` | `sf-table-move` | Attivo come alias | — |
| Evento `sf-view-table-cell-set` | `sf-table-cell-set` | Attivo come alias | — |
| Evento `sf-view-table-view-change` | `sf-table-view-change` | Attivo come alias | — |
| Evento `sf-view-table-window` | `sf-table-window` | Attivo come alias | — |

## Vedi anche

- [Nella pagina](/it/guide/smart-components/page/) mostra gli eventi emessi dall’elemento.
- [Dati dal server](/it/guide/smart-components/data/) descrive le risposte dell’host e gli stati.
- [Controlli](/it/guide/smart-components/quality/) illustra la verifica dei nomi.
