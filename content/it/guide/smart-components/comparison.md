---
title: "Confronto con il modello precedente"
description: "Come ritrovare nello standard attuale i concetti della precedente architettura dei componenti smart di SIMAI Framework, basata su classi SfBaseElement e sul manifesto smart.manifest.json."
---

# Confronto con il modello precedente

Prima dello standard, i componenti smart di SIMAI Framework erano classi basate su `SfBaseElement`, con un manifesto `smart.manifest.json` scritto dall’autore. Le tabelle mostrano come ritrovare ciascun concetto nello standard attuale. La migrazione è avvenuta una famiglia per rilascio della coppia SIMAI Framework, da `ui-8e0b5505db8f` a `ui-363de49bdfa8`. Dal rilascio `ui-e84590925e63` tutti i componenti smart di SIMAI Framework adottano il formato di directory 1.4. I vecchi nomi di eventi e metodi funzionano ancora come alias. Per le scadenze consulta [Nomi e vocabolario comune](/it/guide/smart-components/names/).

I nuovi componenti seguono lo standard dal primo rilascio. Durante la migrazione, un adattatore fornisce l’interfaccia ai componenti ancora privi di manifesto. Questa è la sua unica funzione.

## Struttura e interfaccia

| Concetto precedente | Equivalente nello standard | Documentazione |
|:---|:---|:---|
| Attributi e proprietà (`static props`, `inputs`) | **Impostazioni** (`settings`) e **valori** (`values`). Un valore modificabile dall’utente si dichiara una sola volta, in `values` | [Modello del componente](/it/guide/smart-components/model/) |
| Stato del componente | I valori sono esposti all’esterno. Gli stati visibili diventano attributi dell’host in `host-states` | [Markup e template](/it/guide/smart-components/markup/#stato-visibile-nel-markup) |
| Metodi pubblici (`methods`) | **Azioni** (`actions`) con esito `applied` o `refused`. I metodi vengono generati. Non esistono metodi di sola lettura | [Modello del componente](/it/guide/smart-components/model/#azioni-ed-esiti) |
| Classe basata su `SfBaseElement`, `index.js`, `rule.js`, `meta.mjs` | Una directory con cinque file curati dall’autore: `component.json`, `examples.json`, `index.js` con la directory `js/`, `lang/<lingua>.json` e `docs.md`. La build genera la regola del loader, il registro e gli altri file | [Directory e manifesto del componente](/it/guide/smart-components/folder/) |
| Metodi da ridefinire (`onConnected`, `beforeRender`…) | `behaviour.js` contiene i valori calcolati e il codice delle azioni. Sono disponibili solo gli eventi di rendering di base | [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base) |
| Template Lit e `templateContext()` | Lo standard prevede **template HTML** con `{{…}}`, `:attr`, `@event`, `if` ed `each … key`, compilati in Lit durante la build. Attualmente la maggior parte dei componenti genera il markup in JavaScript (`js/templates/`) | [Markup e template](/it/guide/smart-components/markup/) |
| Template esterno (`template="compact"`) | `template.<nome>.html` nella directory del componente. Il nome descrive il layout | [Aspetto](/it/guide/smart-components/look/) |
| Membri pubblici `refresh(reason)`, `set()` e `state` dell’elemento base | Diventano `rerender`, `assign` e il membro privato `#state`, con alias di compatibilità. Il nome `refresh` rimane disponibile per l’azione del vocabolario | [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base) |
| Slot ricavati dai figli del tag | Il contenuto viene inserito direttamente, senza copiarlo. Gli slot supportano `accepts` ed `each` | [Slot](/it/guide/smart-components/slots/) |
| Segnaposto prima del caricamento del codice e skeleton | Markup statico per ogni esempio e idratazione in un solo fotogramma | [Markup e template](/it/guide/smart-components/markup/#markup-statico) |
| Versione del componente e compatibilità con la schermata | **Impronta del contratto** nel registro e nel file di lock. Un ruolo può fissare `part@<versione principale>`. Se cambia un membro utilizzato, la parte viene rifiutata al caricamento | [Directory e manifesto del componente](/it/guide/smart-components/folder/#impronta-del-contratto) |
| Gestori e timer che ogni componente rimuove da sé | **Ambito dell’istanza**: ogni operazione avviata è associata a un segnale di annullamento e termina con l’istanza | [Composizioni](/it/guide/smart-components/assemblies/#ambito-dell-istanza) |
| Salvataggio del manifesto da uno strumento | Un file nuovo usa il formato canonico. Per un file esistente si preservano i byte. L’IA applica modifiche con JSON Patch | [Directory e manifesto del componente](/it/guide/smart-components/folder/#formato-del-manifesto), [Guida per l’IA](/it/guide/smart-components/ai/#applicare-una-patch-al-manifesto) |

## Eventi

| Concetto precedente | Equivalente nello standard | Documentazione |
|:---|:---|:---|
| Eventi con i due punti (`sf-menu:navigate`, `modal:after-close`) | `<tag>-<verbo>` e `<tag>-<verbo>ed`. I nomi precedenti sono alias con una scadenza | [Nomi e vocabolario comune](/it/guide/smart-components/names/#nomi-degli-eventi) |
| Nome DOM dell’evento nel manifesto (`events.sf-modal-closed`) | L’evento si dichiara con un verbo (`closed`). La build ne ricava il nome DOM | [Uso nella pagina](/it/guide/smart-components/page/#nomi-degli-eventi) |
| Suffisso `-intent` (`sf-table-query-intent`) | Verbo del vocabolario: `sf-view-table-query`, `sf-view-table-apply` | [Nomi e vocabolario comune](/it/guide/smart-components/names/#verbi-specifici-del-componente) |
| Convenzione per `change` | `change` segnala solo una modifica eseguita dall’utente. Per osservare una modifica esterna si usa `data.<chiave>` | [Uso nella pagina](/it/guide/smart-components/page/#l-evento-change) |
| `modal:before-close` e altri eventi che precedono un’azione | Richiesta annullabile `<tag>-close {reason, unsaved}` | [Finestre e pannelli](/it/guide/smart-components/layers/#chiusura-con-un-motivo) |
| Fasi `sf-connected`, `sf-before-render`, `sf-disconnected` | Eventi di base `sf-props-change`, `sf-updated`, `sf-after-render`, `sf-component-error`. I componenti non duplicano questi eventi | [Modello del componente](/it/guide/smart-components/model/#interfaccia-di-base) |
| `data-sf-modal-*`, `data-sf-drawer-*` | Un pulsante con `data-sf-action="<id>.<azione>"` | [Uso nella pagina](/it/guide/smart-components/page/#pulsanti-con-data-sf-action) |

## Componenti composti e dati

| Concetto precedente | Equivalente nello standard | Documentazione |
|:---|:---|:---|
| Componente composto (`kind: "composite"`) | **Composizione** (`kind: "assembly"`): parti assegnate a ruoli, un solo proprietario per ciascun dato e regole | [Composizioni](/it/guide/smart-components/assemblies/) |
| Collegamenti tra componenti senza codice applicativo, `composition` | `roles` e `bind`. Le regole (`rules`) descrivono la sequenza «Quando → Solo se → Esegui» | [Regole](/it/guide/smart-components/rules/) |
| Propagazione degli eventi degli elementi annidati | Gli eventi delle parti si fermano al confine della composizione. Solo `emit` li espone all’esterno | [Composizioni](/it/guide/smart-components/assemblies/#confini-della-composizione) |
| Pacchetti di componenti dei prodotti con prefisso del proprietario | SIMAI sviluppa i componenti in SIMAI Framework e nei relativi pacchetti (view, chat, mail, editor, effects, chart, pro) con il solo prefisso `sf-`. Le schermate di un prodotto sono composizioni. Partner e progetti distribuiscono pacchetti con un prefisso proprio e si integrano attraverso l’interfaccia | [Directory e manifesto del componente](/it/guide/smart-components/folder/#dove-sviluppare-i-componenti), [Pacchetti di partner e progetti](/it/guide/smart-components/packages/) |
| Calcoli e flag nel codice applicativo | **Chiavi derivate** da un insieme chiuso di letture e condizioni. Sono disponibili i passaggi `append` e `remove`. Gli altri calcoli spettano al codice della parte | [Composizioni](/it/guide/smart-components/assemblies/#chiavi-derivate), [Regole](/it/guide/smart-components/rules/) |
| Nascondere un campo con gli stili | `if` rimuove la parte dal DOM, dal modulo e dalla validazione. `hidden` la conserva e disabilita i campi al suo interno | [Composizioni](/it/guide/smart-components/assemblies/#mostrare-e-nascondere-le-parti) |
| Gestione di un rifiuto dell’host dopo una modifica non riuscita | Il ramo `otherwise` legge l’esito con `{"outcome": "answer"}`, `"reason"` o `"message"`. `from` legge l’evento | [Regole](/it/guide/smart-components/rules/#quali-dati-legge-otherwise) |
| Un gestore per più eventi | `on` contiene un elenco di trigger. `from` legge solo i campi comuni | [Regole](/it/guide/smart-components/rules/#trigger) |
| Testo di una notifica o di una domanda composto nel codice | La regola passa un codice e un numero. Le stringhe con le forme plurali si trovano in `roles.<ruolo>.words` nel file di lingua | [Lingua](/it/guide/smart-components/language/#messaggi-selezionati-tramite-i-codici-delle-regole) |
| Etichette di opzioni, schede e colonne nelle impostazioni | Il manifesto contiene solo `value` e `key`. Le etichette si trovano in `roles.<ruolo>.items` e `roles.<ruolo>.columns` nel file di lingua | [Lingua](/it/guide/smart-components/language/#etichette-per-elenchi-fissi) |
| Schede definite tramite un metodo a partire da un elenco di record | Un ruolo per record all’interno del pannello ripete il pannello. Il contenitore usa lo stesso elenco | [Composizioni](/it/guide/smart-components/assemblies/#dentro-un-pannello-contenitore) |
| Nuovo invio in attesa di una risposta | Un’impostazione `concurrency` con valori `parallel`, `queue`, `drop` o `latest`, insieme a `timeout` e `retry`. Esito dell’annullamento: `cancelled` | [Regole](/it/guide/smart-components/rules/#esecuzioni-concorrenti) |
| Risposta progressiva della chat, caricamento di un file (`upsert`, `file-complete`) | Ciclo di vita comune per i flussi: `begun`, `chunk`, `completed`, `failed`, `cancelled`. Il record espone la chiave `growing` | [Dati del server](/it/guide/smart-components/data/#flussi) |
| Verifica dell’intero modulo solo con un normale `<form>` | Una composizione può fungere da modulo: `form.aggregates` espone `valid`, `value`, `check-validity` e `reset` | [Campi dei moduli](/it/guide/smart-components/forms/#usare-una-composizione-come-modulo) |
| Recipe e Document come secondo modello di composizione | Il modello è unico. Recipe e Document vengono compilati in composizioni oppure restano formati di archiviazione | [Composizioni](/it/guide/smart-components/assemblies/#un-unico-modello-di-composizione) |
| Porta dell’host e intenti | `port` nel manifesto e adattatore generato. Una **sorgente**, `sf-source`, fornisce i dati. L’host può dare **quattro risposte** | [Dati del server](/it/guide/smart-components/data/) |
| Porta passata manualmente a ogni componente | Si invoca `connect-port` una volta sulla composizione principale. Il runtime propaga la porta alle parti a ogni livello | [Dati del server](/it/guide/smart-components/data/#porte-nelle-composizioni) |
| Richiesta di un elenco: vista, ordinamento e pagina | Chiavi `saved-view`, `sort` come elenco `[{key, direction}]`, valori numerici `page` e `page-size`. Le forme precedenti sono alias fino al 2026-12-01 | [Nomi e vocabolario comune](/it/guide/smart-components/names/#chiavi-dei-dati-della-schermata) |
| Rilettura dei dati di una scheda chiusa | Una parte già avviata in un contenitore chiuso rinvia le letture e le esegue una sola volta all’apertura | [Primo disegno e caricamento differito](/it/guide/smart-components/first-paint/) |
| Stati dei dati (`populated` e altri) | Sette stati del vocabolario. `ready` sostituisce `populated` | [Dati del server](/it/guide/smart-components/data/#i-sette-stati-dei-dati) |
| Vista personale (`persistence.view_preference`) | Il componente mantiene `persistence.view_preference` nel manifesto. Una chiave della composizione usa il flag `"persist": "local"` oppure `"host"` | [Composizioni](/it/guide/smart-components/assemblies/#cronologia-e-persistenza) |
| Campi basati sul tipo di proprietà, celle di tabella | Una cella visualizza il valore con markup basato su classi. L’elemento smart serve solo per modificarlo. Durante la modifica in una cella, il record attende `settle` | [Record: righe e nodi](/it/guide/smart-components/entries/) |

## Migrazione del manifesto da `smart.manifest.json` a `component.json`

| Prima | Nello standard |
|:---|:---|
| `inputs` (schema JSON) | `settings` e `values` |
| `events` | `events` con nomi tratti dal vocabolario |
| `methods` | `actions`. I metodi di lettura vengono eliminati |
| `state.machines` | Per un componente dati, lo stato dei dati `state`. Per un campo, gli stati visibili (`at-min`, `inherited`) come attributi dell’host |
| `persistence` | `persist` sulla chiave |
| `composition` | `roles` e `bind`. La build ricava `uses`. `declarative.slots` → `slots`, `declarative.host_port` → `port` |
| `capabilities`, `tags`, `reuse_mode`, `lifecycle` | Catalogo `catalogue.json` |
| `provenance`, `runtime_pair` | File di lock della build |
| Dati per Studio | `examples.json` |
| `readiness` | Verifiche dello standard |
| `contracts.*` (testo libero) | `docs.md` oppure un esempio |
| `accessibility.keyboard`, `accessible_name` | `accessibility.keys` con le azioni e `accessibility.name.from` |
| `aria-label`, `role` come impostazioni di ingresso | Attributi dell’host, esclusi dalle impostazioni |
| Impostazione stringa che contiene numeri (`min`, `max`, `step`, `heading-level`) | `number` con `integer`, `min`, `max` e `step` |
| `keys` per la tastiera di una parte | `keyboard`. `keys` contiene solo i dati della composizione |
| Effetti collaterali in forma libera | `side-effects` |
| `announces` al livello principale | `accessibility.announces` |
| `security`, `ownership`, `presentation`, `ai_guidance` | Invariati |

Con il formato di directory 1.4 non occorre più scrivere `smart.manifest.json`. La build lo genera da `component.json`, `examples.json` e `lang/`, insieme a `rule.js`, `aliases.json`, `meta.mjs`, ai file di Studio e a `probe.json`.

Uno script converte i manifesti precedenti. Elenca per componente gli elementi che non è riuscito a collocare, affinché siano verificati durante il controllo dei manifesti migrati. Per i dettagli consulta [Directory e manifesto del componente](/it/guide/smart-components/folder/).

## Differenze note nella distribuzione attuale

Lo standard elenca i punti in cui i componenti distribuiti differiscono ancora dalle specifiche. Ciascuno viene corretto durante la migrazione della relativa famiglia.

I seguenti punti sono stati risolti e rimossi dalla tabella:

- Il core ha smesso di nascondere l’intera pagina e l’elemento non viene più disegnato accanto ai suoi figli statici. L’idratazione è gestita dalla base condivisa (simai/ui-source#39, #40, rilascio `ui-133dc02b833d`).
- `sf-tree` disegna i record in una struttura piatta di righe basate su classi e identificate da una chiave. Oltre 300 record visibili disegna solo quelli nella finestra (simai/ui-source#43, `sf-tree` 2.0, rilascio `ui-363de49bdfa8`).
- `sf-view-properties` mantiene una versione per record e legge le sezioni tramite `group.load` (punti 25 e 35 della migrazione, porta 1.15.0 nel rilascio `ui-dde3ef154c34`, ui-pro `c6f3cfc`).
- Una parte con una condizione `if` falsa, in un contenitore chiuso o con `start` impostato su `opened` o `visible` rinvia il caricamento del codice. Anche gli editor dei campi di `sf-view-properties` vengono caricati su richiesta (simai/ui-source#47, rilascio `ui-6d7ee4232223`, ui-pro `41956dc`).
- Ogni elemento smart espone l’azione di base `connect-port` e `SF.Assembly` propaga la porta alle parti (rilascio `ui-8ae9162049f4`).
- Il controllo 36 viene eseguito nel browser sul candidato al rilascio: la rimozione di un componente elimina anche i suoi gestori, timer e richieste (punto 36 della migrazione, rilascio `ui-5b5b8543358e`).
- Prima dell’arrivo del codice, l’elemento occupa soltanto lo spazio assegnato dalla pagina. Viene disegnato dopo il caricamento degli stili. Il loader non occupa il thread principale per oltre 50 ms (ambiente di prova 25, rilascio `ui-f528fb4a3c0a`).
- Gli elementi smart della pagina condividono un unico runtime. Ogni composizione usava prima una propria copia del livello degli elementi (rilascio `ui-1fe369009512`).
- Quando la porta è dichiarata nell’elemento, il core richiede le prime righe prima di caricare il codice dei componenti (`SF.EarlyPort`, rilascio `ui-9d72994c3163`).
- La voce di registro `smart.manifest.json` ora corrisponde a `component.json`: è la build a generarla (standard 1.4, tutti i componenti smart di SIMAI Framework dal rilascio `ui-e84590925e63`).

Punti ancora aperti:

| Problema | Attività |
|:---|:---|
| `sf-modal` copia il contenuto dello slot con `outerHTML` e perde i gestori collegati dalla pagina | simai/ui-source#42 |
| Gli identificatori generati dal contatore coincidono per i campi basati su classi e i campi smart | simai/ui-source#41 |
| Esistono tre elenchi dei livelli e due valori di base per z-index | simai/ui-source#36, #37 |
| `sf-view-table` crea oltre cento nodi per riga e non limita il rendering alla finestra visibile | simai/ui-pro#2 |
| La descrizione di `sf-switch` finisce nel nome. `sf-menu` dichiara `Escape` per tutti i layout | simai/ui-source#44 |
| `SF.language.use` ha precedenza su `[lang]`. Mancano i plurali e la coppia di pacchetti non distribuisce i file di lingua | simai/ui-source#45 |
| In `body`, `sf-modal` perde lingua, tema e variabili dell’host. Il colore di `sf-switch` attivo usa soltanto il token del ruolo | simai/ui-source#46 |
| Uno `sf-switch` attivo e privo di `value` invia al modulo una stringa vuota invece di `on` | simai/ui-source#38 |
| Un errore del campo impostato da un’azione cambia solo il colore e il modulo viene comunque inviato | Scenario A2 dello standard |
| Alcune impostazioni hanno nomi di membri del prototipo: `aria-label`, `title`, `role`, `blur`, `prefix`, `spellcheck`. `aria-label` e `role` verranno rimossi dalle impostazioni. Gli altri nomi cambieranno, con alias di compatibilità | Punto 26 della migrazione |
| Il convertitore di manifesti usa nomi DOM come chiavi degli eventi. Dovrà usare verbi | Punto 27 della migrazione |
| `keys` (tastiera), gli effetti collaterali e `announces` si trovano ancora nelle vecchie posizioni. Le vecchie forme vengono lette con un avviso fino alla versione 1.4.0 | Punto 28 della migrazione |
| Alcune impostazioni conservano i numeri come stringhe. Diventeranno di tipo `number` | Punto 29 della migrazione |
| La documentazione di alcuni componenti ha un secondo testo oltre a `docs.md`. Il riferimento viene generato dal rilascio anziché dal candidato | Punto 30 della migrazione |
| `sf-message-log` sostituisce il nodo del messaggio a ogni frammento della risposta e il focus passa a `body`. Il flusso dei messaggi si configura soltanto tramite metodi | Punto 31 della migrazione |
| `sf-chat-composer` è stato sviluppato nel prodotto. I suoi eventi `sf-chat-send` e `sf-chat-stop` diventano `sf-chat-composer-submit` e `sf-chat-composer-stop` | Punto 32 della migrazione |
| Studio non apre il manifesto e un singolo salvataggio ne perde alcuni dati: `id`, `version`, `family`, nomi dei ruoli, contrassegno «automatico» e file di lingua | Punto 33 della migrazione |
| Tutti i tag vengono definiti nello stesso registro degli elementi. Due versioni principali dello stesso tag non possono quindi convivere sulla pagina | Punto 34 della migrazione |
| ui-admin passa manualmente la porta a ogni componente (`setHostPort`) e risponde direttamente a `sf-host-port-request`. Il runtime delle composizioni propaga la porta, ripete i pannelli, rinvia le letture e seleziona i messaggi tramite codice | Punto 37 della migrazione |
| La porta delle viste dati 1.12 non accetta `confirm` nell’operazione collettiva `bulk.apply_selected`, anche quando gli host richiedono conferma. La porta 1.13.0 aggiunge il campo | simai/ui-source#48, punto 38 della migrazione |
| `sf-view-properties` non emette `saved` e non ha uno stato chiuso. La pagina deve quindi creare e rimuovere il pannello | simai/ui-pro#4, punto 39 della migrazione |
| L’ambiente di prova ui-admin aggiorna due volte l’elenco all’avvio. L’host di riferimento usa trattini nei codici di motivazione, Larena usa trattini bassi. L’host di riferimento non risponde a `record.delete` | simai/ui-admin#1, punto 40 della migrazione |
| La chiave `view` occupa un nome riservato e l’ordinamento è rappresentato come `{field, dir}` | Punto 41 della migrazione |
| `sf-tabs` riceve le voci tramite il metodo `setItems` e dichiara `items` come stringa. `sf-modal` e `sf-toast` non accettano `code` e `count` | Punto 42 della migrazione |
| Nel catalogo delle parti alcuni eventi hanno nomi DOM, alcuni campi degli eventi contengono l’elemento stesso e alcune impostazioni sono attributi dell’host. Alcuni membri usano nomi del prototipo e alcune impostazioni di tipo stringa contengono un elenco. L’evento di flusso `started` prende il nome `begun` | Punto 43 della migrazione |
| Le impostazioni stringa delle parti contengono testo per l’utente. I testi predefiniti passano a `runtime` nel file di lingua. Il sostituto di `sf-source` riceveva `page` come oggetto | Punto 44 della migrazione |

## Questioni aperte nello standard

Lo standard 1.3.12 lascia aperte le seguenti questioni:

- La versione principale di ui-pro in relazione alle coppie di pacchetti SIMAI Framework.
- La corrispondenza tra tipi di valore del documento di composizione e tipi delle chiavi. La direzione è definita, ma la tabella verrà redatta con il primo documento compilato da Docara o Larena.
- I componenti di comportamento successivi a `sf-source`: `sf-form-state` (la chiave «modulo modificato» letta da `unsaved` del livello) e le scorciatoie da tastiera.
- Le modifiche ottimistiche a singole chiavi nelle righe e il loro annullamento nella barra di verifica di Studio.
- Il markup statico di due versioni principali dello stesso tag sulla stessa pagina.
- Gli operatori di collegamento oltre a `debounce` e le letture oltre l’elenco chiuso. Ciascuna aggiunta richiede una dimostrazione nell’ambiente di prova.
- Il passaggio `do` non restituisce dati alla regola. Il riepilogo e l’impronta della conferma dell’host raggiungono la regola tramite i valori della sorgente. Un `answer` facoltativo per `do`, analogo a quello di `ask`, permetterebbe di rimuoverli dall’interfaccia della sorgente.
- Il trasporto per `persist: "host"`: che cosa deve offrire l’host per memorizzare un’impostazione al posto del browser?
- Una composizione che funge essa stessa da livello deve dichiarare `layer` ed entrare nello stack comune dei livelli?
- La verifica dell’esistenza dei file citati nel manifesto, inclusi `docs.md`, i layout e i file di lingua.
- Le stringhe di un tratto: `field-inherit@1` fornisce ai sei campi le impostazioni testuali `inherited-text` e `reset-label`. Resta da decidere se l’interfaccia del tratto debba elencare separatamente le proprie stringhe.

## Vedi anche

- [Componenti smart](/it/guide/smart-components/) — introduzione al capitolo.
- [Nomi e vocabolario comune](/it/guide/smart-components/names/#alias-dei-nomi-precedenti) — alias dei nomi precedenti e relative scadenze.
